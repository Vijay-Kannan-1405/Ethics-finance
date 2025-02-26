import { executeQuery } from '../../src/handler/db.ts';

//
export const getAvailableNotificationRepo = async (userId: string) => {
    const query = `SELECT 
    n.notificationId, 
    n.senderId, 
    n.receiverId, 
    n.type, 
    n.message, 
    n.relatedId, 
    n.createdAt, 
    n.isRead, 
    u.name AS senderName 
FROM 
    notifications AS n 
LEFT JOIN 
    users AS u 
ON 
    u.userId = n.senderId 
WHERE 
    JSON_CONTAINS(receiverId, ?)`;

    const queryResponse = await executeQuery(query, [`"${userId}"`]);

    return queryResponse;
};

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

export const addBulkNotificationRepo = async (values: string[][]) => {
    const query = `INSERT INTO notifications (notificationId, senderId, receiverId, type, message, relatedId) VALUES ?`;

    const queryResponse = await executeQuery(query, [values]);

    return queryResponse.affectedRows;
};

export const updateIsReadRepo = async (notificationId: string) => {
    const query = `UPDATE notifications SET isRead=1 WHERE notificationId=?`;

    const queryResponse = await executeQuery(query, [notificationId]);

    return queryResponse.affectedRows;
};

export const getReceiversRepo = async ({
    admin = false,
}: {
    admin: boolean;
}) => {
    let query = '';
    if (admin) query = `SELECT userId FROM users WHERE role='admin'`;

    const queryResponse = await executeQuery(query);

    return queryResponse.map((n: any) => n.userId);
};

export const getExpiredServiceRepo = async () => {
    const query = `SELECT s.*, u.*
FROM service_expiry AS s
LEFT JOIN users AS u ON s.userId = u.userId
WHERE expiryAt BETWEEN CURRENT_DATE() AND DATE_ADD(CURRENT_DATE(), INTERVAL 3 DAY)`;

    const queryResponse = await executeQuery(query);

    return queryResponse;
};
