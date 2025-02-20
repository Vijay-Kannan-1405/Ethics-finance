import { createContext } from 'react';
import { IAllMessages } from 'services/repository/authentication';

//
export const UserContext = createContext<Partial<IUser> | undefined>(undefined);
export const SocketContext = createContext<{
    messages: Record<string, IAllMessages>;
    sendMessage: (key: string, payload: ILargeRecord) => void;
    updateIsRead: (payload: ILargeRecord) => void;
}>({ messages: {}, sendMessage: (_) => {}, updateIsRead: (_) => {} });
