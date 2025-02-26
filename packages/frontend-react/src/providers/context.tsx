import { createContext } from 'react';
import {
    IAllMessages,
    INotification,
} from 'services/repository/authentication';

//
export const UserContext = createContext<Partial<IUser> | undefined>(undefined);
export const SocketContext = createContext<{
    messages: Record<string, IAllMessages>;
    notifications: INotification[];
    sendMessage: (key: string, payload: ILargeRecord) => void;
    updateIsRead: (payload: ILargeRecord) => void;
}>({
    messages: {},
    notifications: [],
    sendMessage: (_) => {},
    updateIsRead: (_) => {},
});
