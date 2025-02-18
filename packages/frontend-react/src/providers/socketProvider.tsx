import { ReactNode, useEffect, useState } from 'react';

//
import {
    connect,
    disconnect,
    listenMessages,
    listenMessageUpdates,
    ping,
    sendMessage,
    updateIsRead,
} from 'services/libraries/socket';
import { SocketContext } from './context';
import { socketURL } from 'services/constants';
import { getMessages } from 'services/repository/authentication';

//
export const SocketProvider = ({ children }: { children: ReactNode }) => {
    const [messages, setMessages] = useState<Record<string, ILargeRecord[]>>(
        {}
    );

    useEffect(() => {
        connect(socketURL);

        let count = 0;
        const timer = setInterval(() => {
            ping(count);
            count++;
        }, 10000);

        listenMessages((data) => {
            setMessages((prev) => {
                const _data = prev;
                _data[data.receiverId].push(data);
                return _data;
            });
        });

        listenMessageUpdates((data) => {
            setMessages((prev) => {
                const _data = prev;
                _data[data.senderId].map((d) => {
                    if (
                        d.receiverId === data.receiverId &&
                        d.conversationId === data.conversationId
                    )
                        d.isRead = 1;
                });
                return _data;
            });
        });

        getMessages().then(setMessages);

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
