import { ReactNode, useEffect, useState } from 'react';
import {
    connect,
    disconnect,
    listenMessages,
    listenMessageUpdates,
    ping,
    sendMessage as _sendMessage,
    updateIsRead,
} from 'services/libraries/socket';
import { SocketContext } from './context';
import { socketURL } from 'services/constants';
import {
    getMessages,
    IAllMessages,
    IMessage,
} from 'services/repository/authentication';
import { decryptData, encryptMessage } from 'services/repository/utils';

//
export const SocketProvider = ({ children }: { children: ReactNode }) => {
    const [messages, setMessages] = useState<Record<string, IAllMessages>>({});

    const sendMessage = async (key: string, _payload: ILargeRecord) => {
        const { payload, encryptedPayload } = await encryptMessage(
            key,
            _payload
        );
        if (!messages[_payload.receiverId]) fetchMessages();
        else
            setMessages((prev) => {
                const newMessages = { ...prev };
                newMessages[_payload.receiverId].messages.push({
                    ...payload,
                    isRead: 0,
                    createdAt: new Date().toISOString(),
                });
                return newMessages;
            });
        _sendMessage(encryptedPayload);
    };

    const fetchMessages = () => {
        getMessages()
            .then(async (data) => {
                const _messages: Record<string, IAllMessages> = {};
                for (const key in data) {
                    if (!data[key]?.messages) continue;
                    _messages[key] = {
                        ...data[key],
                        messages: [] as IMessage[],
                    };
                    for (const message of data[key].messages) {
                        const decryptedMessage = await decryptData(
                            message.symmetricKey,
                            message.encryptedData,
                            message.iv
                        );
                        _messages[key].messages.push({
                            ...message,
                            ...decryptedMessage,
                            senderId: data[key].senderId,
                            receiverId: data[key].receiverId,
                            message: decryptedMessage.message || '',
                            files: decryptedMessage.files || [],
                        });
                    }
                }
                setMessages(_messages);
            })
            .catch((error) => {
                console.error('Failed to fetch messages:', error);
            });
    };

    useEffect(() => {
        connect(socketURL);

        let count = 0;
        const timer = setInterval(() => {
            ping(count);
            count++;
        }, 10000);

        listenMessages((data) => {
            if (!messages[data.receiverId]) fetchMessages();
            else
                setMessages((prev) => {
                    const newMessages = { ...prev };
                    newMessages[data.receiverId].messages.push(data);
                    return newMessages;
                });
        });

        listenMessageUpdates((data) => {
            setMessages((prev) => {
                const newMessages = { ...prev };
                if (newMessages[data.senderId]) {
                    newMessages[data.senderId].messages = newMessages[
                        data.senderId
                    ].messages.map((msg) => {
                        if (
                            msg.conversationId === data.conversationId &&
                            msg.receiverId === data.receiverId
                        ) {
                            return { ...msg, isRead: 1 };
                        }
                        return msg;
                    });
                }
                return newMessages;
            });
        });

        fetchMessages();

        return () => {
            disconnect();
            clearInterval(timer);
        };
    }, []);

    return (
        <SocketContext.Provider value={{ messages, sendMessage, updateIsRead }}>
            {children}
        </SocketContext.Provider>
    );
};
