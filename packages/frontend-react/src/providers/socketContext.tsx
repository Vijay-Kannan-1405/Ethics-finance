import { ReactNode, useContext, useEffect, useState } from 'react';
import {
    connect,
    disconnect,
    listenMessages,
    listenMessageUpdates,
    ping,
    sendMessage as _sendMessage,
    updateIsRead,
    listenUserStatus,
} from 'services/libraries/socket';
import { SocketContext, UserContext } from './context';
import { socketURL } from 'services/constants';
import {
    getMessages,
    getNotifications,
    IAllMessages,
    INotification,
} from 'services/repository/authentication';
import {
    decryptData,
    encryptMessage,
    getDeviceToken,
} from 'services/repository/utils';

//
export const SocketProvider = ({ children }: { children: ReactNode }) => {
    const user = useContext(UserContext);
    const [messages, setMessages] = useState<Record<string, IAllMessages>>({});
    const [notifications, setNotifications] = useState<INotification[]>([]);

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

    const fetchMessages = async () => {
        return await getMessages()
            .then(async (data) => {
                const _messages: Record<string, IAllMessages> = {};
                for (const key in data) {
                    if (!data[key]?.messages) continue;
                    const message = data[key].lastMessage;
                    const decryptedMessage = message
                        ? await decryptData(
                              message.symmetricKey,
                              message.encryptedData,
                              message.iv
                          )
                        : {};
                    _messages[key] = {
                        ...data[key],
                        status: 'offline',
                        lastMessage: { ...message, ...decryptedMessage },
                        messages: data[key].messages,
                    };
                }
                setMessages(_messages);
                return data;
            })
            .catch((error) => {
                console.error('Failed to fetch messages:', error);
            });
    };

    useEffect(() => {
        let count = 0;
        let timer = 0;

        if (user?.userId) {
            getNotifications().then(setNotifications);
            fetchMessages().then(async () => {
                const token = await getDeviceToken();
                connect(socketURL, {
                    userId: user!.userId!,
                    token: token || '',
                });
                timer = setInterval(() => {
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
                        const currentUserId =
                            data.senderId === user.userId
                                ? data.receiverId
                                : data.senderId;
                        if (
                            newMessages[currentUserId] &&
                            newMessages[currentUserId].conversationId ===
                                data.conversationId &&
                            user.userId !== data.senderId
                        ) {
                            newMessages[currentUserId].unreadCount = 0;
                        }
                        return newMessages;
                    });
                });

                listenUserStatus((data) => {
                    if (data.userId !== user?.userId)
                        setMessages((prev) => {
                            const users = { ...prev };
                            if (users[data.userId])
                                users[data.userId].status = data.status;
                            return users;
                        });
                });
            });

            return () => {
                disconnect();
                clearInterval(timer);
            };
        }
    }, [user?.userId]);

    return (
        <SocketContext.Provider
            value={{ messages, notifications, sendMessage, updateIsRead }}
        >
            {children}
        </SocketContext.Provider>
    );
};
