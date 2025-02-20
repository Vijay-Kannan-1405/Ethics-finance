import { executeQuery } from '../../src/handler/db.ts';

//
export const getUserByIDandSecretKeyRepo = async (
    userId: string,
    secretKey: string
) => {
    const query = `SELECT * FROM users WHERE userId=? AND secretKey=? AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [userId, secretKey]);

    return queryResponse[0];
};

export const createUserRepo = async ({
    userId,
    name,
    dob,
    email,
    phoneNumber,
    profileURL,
    passwordHash,
    secretKey,
    createdBy,
}: IUser) => {
    const query = `INSERT INTO users (userId, name, dob, email, phoneNumber, profileURL, passwordHash, secretKey, createdBy) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        userId,
        name,
        dob,
        email,
        phoneNumber,
        profileURL,
        passwordHash,
        secretKey,
        createdBy,
    ]);

    return queryResponse.insertId;
};

export const updateEmailVerification = async (email: string) => {
    const query = `INSERT INTO verifications (source) VALUES (?)`;

    const queryResponse = await executeQuery(query, [email]);

    return queryResponse.affectedRows;
};

export const getOTPRepo = async ({ source }: { source: string }) => {
    const query = `SELECT code FROM verifications WHERE source=?`;

    const queryResponse = await executeQuery(query, [source]);

    return queryResponse[0];
};

export const updateVerificationOTPRepo = async (
    source: string,
    otp: string
) => {
    const query = `INSERT INTO verifications (source, code) VALUES (?, ?) ON DUPLICATE KEY UPDATE code = VALUES(code)`;

    const queryResponse = await executeQuery(query, [source, otp]);

    return queryResponse.affectedRows;
};

export const verifySourceOTPRepo = async (source: string, otp?: string) => {
    const query = `SELECT COUNT(*) AS count FROM verifications WHERE source=? AND code=?`;

    const queryResponse = await executeQuery(query, [source, otp]);

    return queryResponse[0]?.count;
};

export const updateVerificationRepo = async (
    source: string,
    type: 'email' | 'phone',
    otp?: string
) => {
    // if (type === 'email') {
    //     const query = `UPDATE verifications SET verified=1 WHERE source=?`;

    //     const queryResponse = await executeQuery(query, [source]);

    //     return queryResponse.affectedRows;
    // } else if (type === 'phone') {
    const query = `UPDATE verifications SET verified=1, code='' WHERE source=? AND code=?`;

    const queryResponse = await executeQuery(query, [source, otp]);

    return queryResponse.affectedRows;
    // }
};

export const getUserBySourceRepo = async ({
    email,
    phoneNumber,
}: {
    email?: string;
    phoneNumber?: string;
}) => {
    if (email) {
        const query = `SELECT * FROM users WHERE email=? AND status='active' AND isDeleted=0`;

        const queryResponse = await executeQuery(query, [email]);

        return queryResponse[0];
    } else {
        const query = `SELECT * FROM users WHERE phoneNumber=? AND status='active' AND isDeleted=0`;

        const queryResponse = await executeQuery(query, [phoneNumber]);

        return queryResponse[0];
    }
};

export const checkUserVerifiedRepo = async (source: string) => {
    const query = `SELECT count(*) AS count FROM verifications WHERE source=? AND verified=1 AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [source]);

    return queryResponse[0].count;
};

export const getUserByIdRepo = async (userId: string) => {
    const query = `SELECT userId, name, email, phoneNumber, dob, profileURL, role, isTempPassword FROM users WHERE userId=? AND status='active' AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse[0];
};

export const getLocalUserByIdRepo = async (userId: string) => {
    const query = `SELECT * FROM users WHERE userId=? AND status='active' AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse[0];
};

export const updateResetPasswordKeyRepo = async (
    resetPasswordKey: string,
    userId: string
) => {
    const query = `UPDATE users SET resetPasswordKey=? WHERE userId=? AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [resetPasswordKey, userId]);

    return queryResponse.affectedRows;
};

export const updatePasswordByKeyRepo = async (
    passwordHash: string,
    userId: string,
    secretKey: string,
    resetPasswordKey: string
) => {
    const query = `UPDATE users SET passwordHash=?, secretKey=?, resetPasswordKey='' WHERE userId=? AND resetPasswordKey=?  AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [
        passwordHash,
        secretKey,
        userId,
        resetPasswordKey,
    ]);

    return queryResponse.affectedRows;
};

export const updatePasswordRepo = async (
    passwordHash: string,
    userId: string
) => {
    const query = `UPDATE users SET passwordHash=?, isTempPassword=0 WHERE userId=? AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [passwordHash, userId]);

    return queryResponse.affectedRows;
};

export const increaseFailedAttemptRepo = async (userId: string) => {
    const query = `UPDATE users SET failedAttempts = failedAttempts+1, isSuspended = CASE WHEN failedAttempts >= 3 THEN 1 ELSE 0 END, suspendedAt = CASE WHEN failedAttempts >= 3 THEN CURRENT_TIMESTAMP ELSE NULL END WHERE userId=? AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse.affectedRows;
};

export const updateUserRepo = async (userId: string, user: Partial<IUser>) => {
    const query = `UPDATE users SET ${Object.entries(user)
        .map(
            ([key, value]) =>
                `${key}=${key === 'lastLoginTime' ? 'CURRENT_TIMESTAMP' : `'${value}'`}`
        )
        .join(', ')} WHERE userId='${userId}' AND isDeleted=0`;

    const queryResponse = await executeQuery(query, []);

    return queryResponse.affectedRows;
};

export const updateSecretKeyRepo = async (
    secretKey: string,
    userId: string
) => {
    const query = `UPDATE users SET secretKey=? WHERE userId=? AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [secretKey, userId]);

    return queryResponse.affectedRows;
};

/** ADDRESS CRUD **/
export const createAddressRepo = async ({
    addressId,
    userId,
    doorNo,
    street,
    city,
    state,
    country,
    zipCode,
    latitude,
    longitude,
}: IAddress) => {
    const query = `INSERT INTO addresses (addressId, userId, doorNo, street, city, state, country, zipCode, latitude, longitude) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        addressId,
        userId,
        doorNo,
        street,
        city,
        state,
        country,
        zipCode,
        latitude,
        longitude,
    ]);

    return queryResponse.insertId;
};

export const addressListRepo = async (userId: string) => {
    const query = `SELECT addressId, doorNo, street, city, state, country, zipCode, latitude, longitude FROM addresses WHERE userId=? AND isDeleted=0`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse;
};

export const updateAddressRepo = async (
    addressId: string,
    data: Partial<IAddress>
) => {
    const query = `UPDATE addresses SET ${Object.entries(data)
        .filter(([_, value]) => Boolean(value))
        .map(([key, value]) => `${key}='${value}'`)
        .join(', ')} WHERE addressId=?`;

    const queryResponse = await executeQuery(query, [addressId]);

    return queryResponse.affectedRows;
};

export const deleteAddressRepo = async (addressId: string) => {
    const query = `UPDATE addresses SET isDeleted=1 WHERE addressId=?`;

    const queryResponse = await executeQuery(query, [addressId]);

    return queryResponse;
};

export const hardDeleteAddressRepo = async (addressId: string) => {
    const query = `DELETE FROM addresses WHERE addressId=?`;

    const queryResponse = await executeQuery(query, [addressId]);

    return queryResponse;
};

/** ADDRESS CRUD **/
export const createUserBulkServiceRepo = async (data: string[][]) => {
    const query = `INSERT INTO service_expiry (userId, serviceName, expiryAt) VALUES ? ON DUPLICATE KEY UPDATE expiryAt = VALUES(expiryAt)`;

    const queryResponse = await executeQuery(query, [data]);

    return queryResponse?.affectedRows;
};

export const updateDocumentRepo = async (
    userId: string,
    {
        docId,
        uploadType,
        docType,
        url,
    }: {
        docId: string;
        uploadType: string;
        docType: string;
        url: string;
    }
) => {
    const query = `INSERT INTO users_document (docId, userId, uploadType, docType, url, uploadedUserId) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE url = VALUES(url)`;

    const queryResponse = await executeQuery(query, [
        docId,
        userId,
        uploadType,
        docType,
        url,
        userId,
    ]);

    return queryResponse;
};

// Messages
export const addMessageRepo = async ({
    conversationId,
    senderId,
    receiverId,
    encryptedData,
    iv,
    senderSymmetricKey,
    receiverSymmetricKey,
}: {
    conversationId: string;
    senderId: string;
    receiverId: string;
    encryptedData: string;
    iv: string;
    senderSymmetricKey: string;
    receiverSymmetricKey: string;
}) => {
    const query = `INSERT INTO messages (conversationId, senderId, receiverId, encryptedData, iv, senderSymmetricKey, receiverSymmetricKey) VALUES (?, ?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        conversationId,
        senderId,
        receiverId,
        encryptedData,
        iv,
        senderSymmetricKey,
        receiverSymmetricKey,
    ]);

    return queryResponse;
};

export const updateConversationReadRepo = async ({
    conversationId,
    receiverId,
}: {
    conversationId: string;
    receiverId: string;
}) => {
    const query = `UPDATE messages SET isRead=1 WHERE conversationId=? AND receiverId=?`;

    const queryResponse = await executeQuery(query, [
        conversationId,
        receiverId,
    ]);

    return queryResponse;
};

export const getMessagesRepo = async (userId: string) => {
    // Fetch the role of the current user
    const roleQuery = `SELECT role FROM users WHERE userId = ?`;
    const roleResponse = await executeQuery(roleQuery, [userId]);
    const userRole = roleResponse.length > 0 ? roleResponse[0].role : '';

    let query = `
        SELECT 
            m.conversationId AS conversationId,
            sender.userId AS senderId,
            sender.name AS senderName,
            sender.email AS senderEmail,
            receiver.userId AS receiverId,
            receiver.name AS receiverName,
            receiver.email AS receiverEmail,
            k.publicKey,
            CASE 
                WHEN COUNT(m.conversationId) = 0 THEN JSON_ARRAY()
                ELSE JSON_ARRAYAGG(
                    JSON_OBJECT(
                        'encryptedData', m.encryptedData,
                        'iv', m.iv,
                        'symmetricKey', 
                            CASE 
                                WHEN m.senderId = ? THEN m.senderSymmetricKey
                                ELSE m.receiverSymmetricKey 
                            END,
                        'isRead', m.isRead,
                        'createdAt', m.createdAt
                    )
                )
            END AS messages
        FROM messages AS m
        LEFT JOIN users AS sender ON sender.userId = m.senderId
        LEFT JOIN users AS receiver ON receiver.userId = m.receiverId
        LEFT JOIN ${process.env.KEY_DATABASE_NAME}.keyPair AS k ON k.userId = m.receiverId`;

    const queryParams: any[] = [userId]; // For symmetricKey CASE

    // Exclude current user from appearing as a standalone user entry, but include their messages
    query += ` WHERE (m.senderId = ? OR m.receiverId = ?)`;
    queryParams.push(userId, userId);

    if (userRole !== 'admin') {
        // For non-admins, additional restrictions based on role
        query += ` AND (
            sender.userId != ? AND (
                receiver.createdBy = ? OR receiver.handlerId = ?
            )
            OR
            receiver.userId != ? AND (
                sender.createdBy = ? OR sender.handlerId = ?
            )
        )`;
        queryParams.push(userId, userId, userId, userId, userId, userId);
    }

    query += `
        GROUP BY m.conversationId, sender.userId, sender.name, sender.email, receiver.userId, receiver.name, receiver.email, k.publicKey
        ORDER BY MAX(m.createdAt) DESC`;

    const queryResponse = await executeQuery(query, queryParams);

    // Fetch users with no messages (for non-admins, filter by createdBy or handlerId)
    let noMessagesQuery = `
        SELECT 
            CONCAT(u.userId, '-', ?) AS conversationId,
            u.userId AS senderId,
            u.name AS senderName,
            u.email AS senderEmail,
            u.userId AS receiverId,
            u.name AS receiverName,
            u.email AS receiverEmail,
            k.publicKey,
            JSON_ARRAY() AS messages
        FROM users AS u
        LEFT JOIN ${process.env.KEY_DATABASE_NAME}.keyPair AS k ON k.userId = u.userId
        WHERE u.userId != ?
        AND NOT EXISTS (
            SELECT 1 FROM messages AS m 
            WHERE m.senderId = u.userId OR m.receiverId = u.userId
        )`;

    const noMessagesParams: any[] = [userId, userId];

    if (userRole !== 'admin') {
        noMessagesQuery += ` AND (u.createdBy = ? OR u.handlerId = ?)`;
        noMessagesParams.push(userId, userId);
    }

    const noMessagesResponse = await executeQuery(
        noMessagesQuery,
        noMessagesParams
    );

    // Combine results (users with messages + users with no messages)
    return [...queryResponse, ...noMessagesResponse];
};

//
export interface IUser {
    userId: string;
    name: string | null;
    dob: string | null;
    email: string | null;
    phoneNumber: string | null;
    profileURL: string | null;
    passwordHash: string | null;
    secretKey: string;
    createdBy: string | null;
}

export interface IAddress {
    addressId: string;
    userId: string;
    doorNo: string;
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    latitude: number;
    longitude: number;
}
