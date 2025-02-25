import { executeQuery } from '../../src/handler/db.ts';

//
export const addNotificationRepo = async ({
    notificationId,
    senderId,
    receiverId,
    type,
    message,
    relatedId,
}: {
    notificationId: string;
    senderId: string;
    receiverId: string;
    type: string;
    message: string;
    relatedId: string;
}) => {
    const query = `INSERT INTO notifications (notificationId, senderId, receiverId, type, message, relatedId) VALUES (?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        notificationId,
        senderId,
        receiverId,
        type,
        message,
        relatedId,
    ]);

    return queryResponse.affectedRows;
};
