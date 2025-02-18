import { createContext } from 'react';

//
export const UserContext = createContext<Partial<IUser> | undefined>(undefined);
export const SocketContext = createContext<{
    messages: ILargeRecord;
    sendMessage: (payload: ILargeRecord) => void;
    updateIsRead: (payload: ILargeRecord) => void;
}>({ messages: [], sendMessage: (_) => {}, updateIsRead: (_) => {} });
