import { createContext } from 'react';

//
export const UserContext = createContext<Partial<IUser> | undefined>(undefined);
