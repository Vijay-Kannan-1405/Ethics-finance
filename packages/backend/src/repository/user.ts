import { parseIfString } from '../../src/utils';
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
    const query = `SELECT u.userId, u.name, u.email, u.phoneNumber, u.dob, u.profileURL, u.role, u.isTempPassword, CASE 
                WHEN (
                    SELECT COUNT(*) 
                    FROM users_document AS ud 
                    WHERE ud.userId = u.userId 
                        AND ud.isDeleted = 0
                        AND ((ud.docType = 'photoID' AND ud.status = 'approved') 
                        OR (ud.docType = 'videoID' AND ud.status = 'approved'))
                ) = 2 THEN 'verified'
                
                WHEN EXISTS (
                    SELECT 1 
                    FROM users_document AS ud 
                    WHERE ud.userId = u.userId 
                        AND ud.isDeleted = 0 
                        AND ud.docType IN ('photoID', 'videoID') 
                        AND ud.status = 'rejected'
                ) THEN 'rejected'
                
                WHEN EXISTS (
                    SELECT 1 
                    FROM users_document AS ud 
                    WHERE ud.userId = u.userId 
                        AND ud.isDeleted = 0 
                        AND ud.docType IN ('photoID', 'videoID') 
                        AND ud.status = 'pending'
                ) THEN 'underReview'
                
                ELSE 'pending'
            END AS idVerified,

            -- Documents JSON
            COALESCE((
                SELECT JSON_ARRAYAGG(
                    JSON_OBJECT(
                        'docId', ud.docId,
                        'mortgageId', ud.mortgageId, 
                        'mortgageIdVisible', LPAD(m.id, GREATEST(3, LENGTH(m.id)), '0'), 
                        'uploadedBy', ud.uploadedBy,
                        'uploadedName', up.name,
                        'docType', ud.docType,
                        'url', ud.url,
                        'status', ud.status,
                        'createdAt', ud.createdAt,
                        'updatedAt', ud.updatedAt
                    )
                )
                FROM users_document AS ud
                LEFT JOIN mortgages AS m ON ud.mortgageId = m.mortgageId  
                LEFT JOIN users AS up ON up.userId = ud.uploadedBy
                WHERE ud.userId = u.userId AND ud.isDeleted=0
            ), JSON_ARRAY()) AS documents
            FROM users AS u WHERE u.userId=? AND u.status='active' AND u.isDeleted=0`;

    const queryResponse = await executeQuery(query, [userId]);
    const detail = queryResponse[0];

    if (detail?.documents) detail.documents = parseIfString(detail.documents);

    return detail;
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
        uploadedBy,
        docType,
        url,
    }: {
        docId: string;
        uploadedBy: string;
        docType: string;
        url: string;
    }
) => {
    const query = `INSERT INTO users_document (docId, userId, uploadedBy, docType, url) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE url = VALUES(url), status='pending'`;

    const queryResponse = await executeQuery(query, [
        docId,
        userId,
        uploadedBy,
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

    const query = `
SELECT 
    m.conversationId,
    CASE 
        WHEN m.senderId = ? THEN m.receiverId
        ELSE m.senderId
    END AS userId,
    CASE 
        WHEN m.senderId = ? THEN receiver.name
        ELSE sender.name
    END AS name,
    CASE 
        WHEN m.senderId = ? THEN receiver.email
        ELSE sender.email
    END AS email,
    k.publicKey,
    COUNT(CASE WHEN m.receiverId = ? AND m.isRead = 0 THEN 1 END) AS unreadCount,
    (
        SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
                'encryptedData', m2.encryptedData,
                'iv', m2.iv,
                'symmetricKey', 
                    CASE 
                        WHEN m2.senderId = ? THEN m2.senderSymmetricKey
                        ELSE m2.receiverSymmetricKey
                    END,
                'senderId', m2.senderId,
                'receiverId', m2.receiverId,
                'isRead', m2.isRead,
                'createdAt', m2.createdAt
            )
        )
        FROM messages m2
        WHERE m2.conversationId = m.conversationId
        ORDER BY m2.createdAt ASC
    ) AS messages,
    JSON_OBJECT(
        'encryptedData', last_msg.encryptedData,
        'iv', last_msg.iv,
        'symmetricKey', 
            CASE 
                WHEN last_msg.senderId = ? THEN last_msg.senderSymmetricKey
                ELSE last_msg.receiverSymmetricKey
            END,
        'senderId', last_msg.senderId,
        'receiverId', last_msg.receiverId,
        'isRead', last_msg.isRead,
        'createdAt', last_msg.createdAt
    ) AS lastMessage
FROM messages AS m
LEFT JOIN users AS sender ON sender.userId = m.senderId
LEFT JOIN users AS receiver ON receiver.userId = m.receiverId
LEFT JOIN ${process.env.KEY_DATABASE_NAME}.keyPair AS k ON k.userId = 
    CASE 
        WHEN m.senderId = ? THEN m.receiverId
        ELSE m.senderId
    END
LEFT JOIN (
    SELECT 
        m2.conversationId,
        m2.encryptedData,
        m2.iv,
        m2.senderSymmetricKey,
        m2.receiverSymmetricKey,
        m2.senderId,
        m2.receiverId,
        m2.isRead,
        m2.createdAt
    FROM messages AS m2
    WHERE m2.createdAt = (
        SELECT MAX(m3.createdAt)
        FROM messages AS m3
        WHERE m3.conversationId = m2.conversationId
    )
) AS last_msg ON last_msg.conversationId = m.conversationId
WHERE m.senderId = ? OR m.receiverId = ?
GROUP BY m.conversationId,
         CASE 
             WHEN m.senderId = ? THEN m.receiverId
             ELSE m.senderId
         END,
         CASE 
             WHEN m.senderId = ? THEN receiver.name
             ELSE sender.name
         END,
         CASE 
             WHEN m.senderId = ? THEN receiver.email
             ELSE sender.email
         END,
         k.publicKey
ORDER BY MAX(m.createdAt) DESC`;

    const queryParams: string[] = [
        userId, // SELECT userId CASE
        userId, // SELECT name CASE
        userId, // SELECT email CASE
        userId, // unreadCount CASE (receiverId = userId)
        userId, // messages symmetricKey CASE
        userId, // lastMessage symmetricKey CASE
        userId, // publicKey CASE
        userId, // WHERE senderId
        userId, // WHERE receiverId
        userId, // GROUP BY userId CASE
        userId, // GROUP BY name CASE
        userId, // GROUP BY email CASE
    ];

    const queryResponse = await executeQuery(query, queryParams);

    // Fetch users with no messages
    let noMessagesQuery = `
        SELECT 
            CONCAT(u.userId, '-', ?) AS conversationId,
            u.userId AS userId,
            u.name AS name,
            u.email AS email,
            k.publicKey,
            JSON_ARRAY() AS messages
        FROM users AS u
        LEFT JOIN ${process.env.KEY_DATABASE_NAME}.keyPair AS k ON k.userId = u.userId
        WHERE u.userId != ?
        AND NOT EXISTS (
            SELECT 1 FROM messages AS m 
            WHERE (m.senderId = u.userId AND m.receiverId = ?) 
               OR (m.receiverId = u.userId AND m.senderId = ?)
        )`;

    const noMessagesParams: string[] = [userId, userId, userId, userId];

    if (userRole !== 'admin') {
        noMessagesQuery += ` AND (u.createdBy = ? OR u.handlerId = ?)`;
        noMessagesParams.push(userId, userId);
    }

    const noMessagesResponse = await executeQuery(
        noMessagesQuery,
        noMessagesParams
    );

    // Combine results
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
