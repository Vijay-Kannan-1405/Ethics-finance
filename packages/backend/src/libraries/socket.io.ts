import socket, { Server } from 'socket.io';
import { DefaultEventsMap } from 'socket.io/dist/typed-events';

//
import { getPrivateKey } from '../services/security';
import { decryptData } from '../../src/utils';
import { logErrorToFile } from '../../src/handler/logger';
import { IError } from '../../src/handler/middleware';
import { createError } from '../../src/handler/error';
import {
    addMessageRepo,
    updateConversationReadRepo,
} from '../../src/repository/user';
// import { sendPushNotification } from './aws';

//
import messages from '../utils/messages';

// Type definition for SocketClient
type SocketClient = socket.Socket<
    DefaultEventsMap,
    DefaultEventsMap,
    DefaultEventsMap,
    any
>;

// Map to store userId -> socket.id mapping
const userSocketMap: { [userId: string]: string } = {}; // Or use Map<string, string>

export const listener = (
    client: SocketClient,
    io: Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>
) => {
    console.info(`client ${client.id} connected`);

    // Handle user joining and mapping userId to socket.id
    client.on('join', (data: { userId: string; token: string }) => {
        io.emit('user_status', { userId: data.userId, status: 'online' });
        if (data.userId) {
            userSocketMap[data.userId] = client.id;
            console.log(`User ${data.userId} mapped to socket ${client.id}`);
            console.log('Current user-socket mapping:', userSocketMap);
            for (const userId in userSocketMap) {
                io.to(client.id).emit('user_status', {
                    userId,
                    status: 'online',
                });
            }

            // if (data.token) {
            //     sendPushNotification(
            //         data.token,
            //         `Welcome to ${process.env.APP_NAME}`
            //     );
            // }
        } else {
            console.warn('Join event received without userId');
        }
    });

    // Handle disconnection and remove mapping
    client.on('disconnect', () => {
        const userId = Object.keys(userSocketMap).find(
            (key) => userSocketMap[key] === client.id
        );
        if (userId) {
            io.emit('user_status', { userId: userId, status: 'offline' });
            delete userSocketMap[userId];
            console.info(
                `User ${userId} disconnected, socket ${client.id} removed`
            );
            console.log('Current user-socket mapping:', userSocketMap);
        } else {
            console.info(`Socket ${client.id} disconnected, no userId mapped`);
        }
    });

    client.on('ping', (count) => {
        console.info(`Ping from ${client.id}: ${count}`);
    });

    client.on('update_message_status', async (data: any) => {
        try {
            await updateConversationReadRepo({
                conversationId: data.conversationId,
                receiverId: data.receiverId,
            });

            // Emit to specific users using the mapping
            const senderSocketId = userSocketMap[data.senderId];
            const receiverSocketId = userSocketMap[data.receiverId];
            if (senderSocketId && receiverSocketId) {
                io.to([senderSocketId, receiverSocketId]).emit(
                    'message_status',
                    data
                );
            } else {
                console.warn(
                    `Socket IDs not found for sender ${data.senderId} or receiver ${data.receiverId}`
                );
            }
        } catch (e) {
            logErrorToFile(e as IError);
        }
    });

    client.on('send_message', async (data: any) => {
        try {
            if (
                data.receiverId &&
                data.encryptedSymmetricKey &&
                data.encryptedData &&
                data.iv
            ) {
                const privateKey = await getPrivateKey(data.receiverId);

                if (!privateKey)
                    throw createError(400, messages.responses.keyNotFound);

                const decryptedData = await decryptData(
                    privateKey,
                    data.encryptedSymmetricKey,
                    data.encryptedData,
                    data.iv
                );

                const message = {
                    senderSymmetricKey: decryptedData.senderSymmetricKey,
                    receiverSymmetricKey: decryptedData.receiverSymmetricKey,
                    encryptedData: decryptedData.encryptedData,
                    iv: decryptedData.iv,
                    conversationId: decryptedData.conversationId,
                    timestamp: new Date().getTime(),
                    senderId: decryptedData.senderId,
                    receiverId: decryptedData.receiverId,
                    isRead: 0,
                };

                // Emit to receiver using socket ID from mapping
                const receiverSocketId = userSocketMap[data.receiverId];
                if (receiverSocketId) {
                    io.to(receiverSocketId).emit('messages', message);
                } else {
                    console.warn(`Receiver ${data.receiverId} not connected`);
                }

                // Add message to database
                await addMessageRepo({
                    senderSymmetricKey: decryptedData.senderSymmetricKey,
                    receiverSymmetricKey: decryptedData.receiverSymmetricKey,
                    encryptedData: decryptedData.encryptedData,
                    iv: decryptedData.iv,
                    conversationId: decryptedData.conversationId,
                    senderId: decryptedData.senderId,
                    receiverId: decryptedData.receiverId,
                });
            } else {
                throw createError(400, 'Missing required message data');
            }
        } catch (e) {
            logErrorToFile(e as IError);
        }
    });
};

// Optional: Export the mapping for external use (if needed)
export const getUserSocketMap = () => userSocketMap;
