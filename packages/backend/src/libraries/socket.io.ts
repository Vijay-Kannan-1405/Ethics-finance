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

//
import messages from '../utils/messages';

//
type SocketClient = socket.Socket<
    DefaultEventsMap,
    DefaultEventsMap,
    DefaultEventsMap,
    any
>;

export const listener = (
    client: SocketClient,
    io: Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>
) => {
    console.info(`client ${client.id} connected`);

    client.on('disconnect', (data) => {
        console.info('user disconnected', data, 'socket id', client.id);
    });

    client.on('ping', (count) => {
        console.info(count);
    });

    client.on('update_message_status', async (data: any) => {
        await updateConversationReadRepo({
            conversationId: data.conversationId,
            receiverId: data.receiverId,
        });

        io.to([data.receiverId, data.senderId]).emit('message_status', data);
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
                // add message to db
                await addMessageRepo({
                    senderSymmetricKey: decryptedData.senderSymmetricKey,
                    receiverSymmetricKey: decryptedData.receiverSymmetricKey,
                    encryptedData: decryptedData.encryptedData,
                    iv: decryptedData.iv,
                    conversationId: decryptedData.conversationId,
                    senderId: decryptedData.senderId,
                    receiverId: decryptedData.receiverId,
                });
                io.to(data.receiverId).emit('messages', message);
            }
        } catch (e) {
            logErrorToFile(e as IError);
        }
    });
};
