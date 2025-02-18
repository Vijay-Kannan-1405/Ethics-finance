import { executeQuery } from '../handler/db.ts';

//
export const isAdmin = async (userId: string) => {
    const query = `SELECT COUNT(*) AS count FROM users WHERE userId=? AND (role='admin' OR role='caseWorker' OR role='introducer')`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse[0]?.count;
};

export const getUserListRepo = async ({
    userId,
    filter,
    role = 'user',
}: {
    userId: string;
    filter: string;
    role: string;
}) => {
    const roleQuery = `SELECT role FROM users WHERE userId=?`;
    const roleResponse = await executeQuery(roleQuery, [userId]);

    const userRole = roleResponse.length > 0 ? roleResponse[0].role : '';

    let query = `
SELECT userId, 
       CONCAT('${{ user: 'CUS', caseWorker: 'CWR', introducer: 'IND' }[role]}', LPAD(id, GREATEST(3, LENGTH(id)), '0')) AS userIdVisible, 
       name, email, phoneNumber, 
       DATE_FORMAT(dob, "%Y-%m-%d") AS dob, 
       profileURL, status, role, createdBy, createdAt, updatedAt,
       CASE 
           WHEN (
               SELECT COUNT(*) 
               FROM users_document AS ud 
               WHERE ud.userId = u.userId 
                     AND ud.isDeleted = 0
                     AND ((ud.docType = 'photoID' AND ud.status = 'approved') 
                     OR (ud.docType = 'videoID' AND ud.status = 'approved'))
           ) = 2 THEN 'verified'
           ELSE 'pending'
       END AS idVerified,
       CASE 
            -- If at least 3 of the required documents are approved -> VERIFIED
            WHEN (
                SELECT COUNT(*) 
                FROM users_document AS ud 
                WHERE ud.userId = u.userId 
                    AND ud.isDeleted = 0 
                    AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                    AND ud.status = 'approved'
            ) >= 3 THEN 'verified'

            -- If ANY document is rejected -> REJECTED
            WHEN EXISTS (
                SELECT 1 FROM users_document AS ud 
                WHERE ud.userId = u.userId 
                    AND ud.isDeleted = 0 
                    AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                    AND ud.status = 'rejected'
            ) THEN 'rejected'
            
            -- If at least ONE is approved but others are pending -> UNDER REVIEW
            WHEN EXISTS (
                SELECT 1 FROM users_document AS ud 
                WHERE ud.userId = u.userId 
                    AND ud.isDeleted = 0 
                    AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                    AND ud.status = 'approved'
            ) THEN 'underReview'
            
            ELSE 'pending'
        END AS docStatus
FROM users AS u
WHERE role = ?`;

    const queryParams = [role];
    if (userRole !== 'admin') {
        query += ' AND (createdBy = ? OR handlerId = ?)';
        queryParams.push(userId);
        queryParams.push(userId);
    }

    const queryResponse = await executeQuery(query, queryParams);
    return queryResponse;
};

export const getUserDetailRepo = async (userId: string) => {
    const query = `SELECT 
    u.userId, 
    CONCAT('CUS', LPAD(u.id, GREATEST(3, LENGTH(u.id)), '0')) AS userIdVisible, 
    u.name, 
    u.email, 
    u.phoneNumber, 
    DATE_FORMAT(u.dob, "%Y-%m-%d") AS dob, 
    u.profileURL, 
    u.status, 
    u.role,
    u.isTempPassword,
    u.createdBy, 
    u.createdAt, 
    u.updatedAt, 
    a.doorNo, 
    a.street, 
    a.city, 
    a.state, 
    a.country, 
    a.zipCode,
    COALESCE((
        SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
                'serviceName', s.serviceName,
                'expiryAt', DATE_FORMAT(s.expiryAt, "%Y-%m-%d"),
                'isActive', CASE WHEN s.expiryAt >= CURDATE() THEN 1 ELSE 0 END
            )
        )
        FROM service_expiry AS s
        WHERE s.userId = u.userId AND s.isDeleted=0
    ), JSON_ARRAY()) AS services,
    COALESCE((
        SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
                'docId', ud.docId,
                'uploadedBy', ud.uploadedBy,
                'docType', ud.docType,
                'url', ud.url,
                'status', ud.status,
                'createdAt', ud.createdAt,
                'updatedAt', ud.updatedAt
            )
        )
        FROM users_document AS ud
        WHERE ud.userId = u.userId AND ud.isDeleted=0
    ), JSON_ARRAY()) AS documents,
    CASE 
        WHEN (
            SELECT COUNT(*) 
            FROM users_document AS ud 
            WHERE ud.userId = u.userId 
                AND ud.isDeleted = 0
                AND ((ud.docType = 'photoID' AND ud.status = 'approved') 
                OR (ud.docType = 'videoID' AND ud.status = 'approved'))
        ) = 2 THEN 'verified'
        ELSE 'pending'
    END AS idVerified,
    CASE 
            -- If at least 3 of the required documents are approved -> VERIFIED
            WHEN (
                SELECT COUNT(*) 
                FROM users_document AS ud 
                WHERE ud.userId = u.userId 
                    AND ud.isDeleted = 0 
                    AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                    AND ud.status = 'approved'
            ) >= 3 THEN 'verified'

            -- If ANY document is rejected -> REJECTED
            WHEN EXISTS (
                SELECT 1 FROM users_document AS ud 
                WHERE ud.userId = u.userId 
                    AND ud.isDeleted = 0 
                    AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                    AND ud.status = 'rejected'
            ) THEN 'rejected'
            
            -- If at least ONE is approved but others are pending -> UNDER REVIEW
            WHEN EXISTS (
                SELECT 1 FROM users_document AS ud 
                WHERE ud.userId = u.userId 
                    AND ud.isDeleted = 0 
                    AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                    AND ud.status = 'approved'
            ) THEN 'underReview'
            
            ELSE 'pending'
        END AS docStatus
FROM 
    users AS u 
LEFT JOIN 
    addresses AS a ON a.userId = u.userId 

WHERE 
    u.userId = ?

`;

    const queryResponse = await executeQuery(query, [userId]);
    const detail = queryResponse[0];

    if (detail?.services)
        detail.services = (
            typeof detail.services === 'string'
                ? JSON.parse(detail.services)
                : detail?.services || []
        ).filter(Boolean);

    if (detail?.documents)
        detail.documents = (
            typeof detail.documents === 'string'
                ? JSON.parse(detail.documents)
                : detail?.documents || []
        ).filter(Boolean);

    return detail;
};

export const updateUserRepo = async (
    userId: string,
    data: { name: string; dob: string; status: string; role: string }
) => {
    const query = `UPDATE users SET ${Object.entries(data)
        .filter(([_, value]) => Boolean(value))
        .map(([key, value]) => `${key}='${value}'`)
        .join(', ')} WHERE userId=?`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse.affectedRows;
};

export const deleteUserRepo = async (userId: string) => {
    const query = `UPDATE users SET isDeleted=1 WHERE userId=? AND role!='admin'`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse.affectedRows;
};

export const updateDocumentRepo = async (
    clientId: string,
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
    const query = `INSERT INTO users_document (docId, userId, uploadedBy, docType, url) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE url = VALUES(url)`;

    const queryResponse = await executeQuery(query, [
        docId,
        clientId,
        uploadedBy,
        docType,
        url,
    ]);

    return queryResponse.affectedRows;
};

export const updateDocStatusRepo = async (docId: string, status: string) => {
    const query = `UPDATE users_document SET status=? WHERE docId=?`;

    const queryResponse = await executeQuery(query, [status, docId]);

    return queryResponse?.affectedRows;
};

export const deleteDocRepo = async (docId: string) => {
    const query = `UPDATE users_document SET isDeleted=1 WHERE docId=?`;

    const queryResponse = await executeQuery(query, [docId]);

    return queryResponse?.affectedRows;
};

export const updateHandlerRepo = async ({
    clientIDs,
    handlerId,
}: {
    clientIDs: string[];
    handlerId: string;
}) => {
    const query = `UPDATE users SET handlerId = ? WHERE userId IN (?)`;

    const queryResponse = await executeQuery(query, [handlerId, clientIDs]);

    return queryResponse.affectedRows;
};

export const updateRoleRepo = async ({
    clientIDs,
    role,
}: {
    clientIDs: string[];
    role: string;
}) => {
    const query = `UPDATE users SET role = ? WHERE userId IN (?)`;

    const queryResponse = await executeQuery(query, [role, clientIDs]);

    return queryResponse.affectedRows;
};

// Mortgages
export const createMortgageRepo = async ({
    mortgageId,
    userId,
    clientId,
    type,
    addressId,
    propertyType,
    commercialType,
    bedRooms,
    propertyValue,
    amount,
    interest,
    provider,
    years,
    months,
    renewalDate,
}: Record<string, string>) => {
    const query = `INSERT INTO mortgages (mortgageId, createdBy, userId, type, addressId, propertyType, commercialType, bedRooms, propertyValue, amount, interest, provider, years, months, renewalDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        mortgageId,
        userId,
        clientId,
        type,
        addressId,
        propertyType,
        commercialType,
        bedRooms,
        propertyValue,
        amount,
        interest,
        provider,
        years,
        months,
        renewalDate,
    ]);

    return queryResponse;
};

export const getMortgageListRepo = async ({ userId }: { userId: string }) => {
    const query = `SELECT m.mortgageId, CONCAT('M', LPAD(m.id, GREATEST(3, LENGTH(m.id)), '0')) AS mortgageIdVisible, m.userId, m.type, m.propertyType, m.commercialType, m.bedRooms, m.propertyValue, m.amount, m.interest, m.provider, m.years, m.months, m.renewalDate, a.doorNo, a.street, a.city, a.state, a.country, a.zipCode FROM mortgages AS m LEFT JOIN addresses AS a ON a.addressId=m.addressId WHERE m.isDeleted=0 AND m.userId=?`;

    const queryResponse = await executeQuery(query, [userId]);

    return queryResponse;
};

export const getMortgageDetailRepo = async ({
    mortgageId,
}: {
    mortgageId: string;
}) => {
    const query = `SELECT * FROM mortgages WHERE isDeleted=0 AND mortgageId=?`;

    const queryResponse = await executeQuery(query, [mortgageId]);

    return queryResponse[0];
};
