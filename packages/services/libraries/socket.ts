import { Socket, io } from 'socket.io-client';

//
type callback = (...args: ILargeRecord) => void;

export let socket: null | Socket = null;

export const connect = (
    url: string,
    payload: { userId: string; token: string }
) => {
    if (socket && socket.connected) return;

    socket = io(url, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
    });

    socket?.emit('join', payload);

    return socket;
};

export const disconnect = () => {
    socket?.disconnect();
};

// Listeners
export const listenMessages = (callback: NonNullable<callback>) => {
    socket?.on('messages', callback);
};

export const listenMessageUpdates = (callback: NonNullable<callback>) => {
    socket?.on('message_status', callback);
};

export const listenUserStatus = (callback: NonNullable<callback>) => {
    socket?.on('user_status', callback);
};

// Emitter
export const sendMessage = (payload: ILargeRecord) => {
    socket?.emit('send_message', payload);
};

export const updateIsRead = (payload: ILargeRecord) => {
    socket?.emit('update_message_status', payload);
};

export const ping = (count: number) => {
    socket?.emit('ping', count);
};
