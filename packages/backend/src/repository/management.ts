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
    status,
    progress,
}: {
    userId: string;
    filter: string;
    role: string;
    status?: string;
    progress?: string;
}) => {
    // Fetch the role of the current user
    const roleQuery = `SELECT role FROM users WHERE userId = ?`;
    const roleResponse = await executeQuery(roleQuery, [userId]);
    const userRole = roleResponse.length > 0 ? roleResponse[0].role : '';

    // Optimized query using LEFT JOINs
    let query = `
        SELECT 
            u.userId, 
            CONCAT('CUS', LPAD(u.id, GREATEST(3, LENGTH(u.id)), '0')) AS userIdVisible, 
            u.name, u.email, u.phoneNumber, 
            DATE_FORMAT(u.dob, "%Y-%m-%d") AS dob, 
            u.profileURL, u.status, u.role, u.createdBy, u.createdAt, u.updatedAt,
            u.progress,
            CASE 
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
            CASE 
                WHEN COUNT(CASE WHEN ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') AND ud.status = 'approved' THEN 1 END) >= 3 
                THEN 'verified'
                WHEN COUNT(CASE WHEN ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') AND ud.status = 'rejected' THEN 1 END) > 0
                THEN 'rejected'
                WHEN COUNT(CASE WHEN ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') AND ud.status = 'approved' THEN 1 END) > 0
                THEN 'underReview'
                ELSE 'pending'
            END AS docStatus,
            k.publicKey
        FROM users AS u
        LEFT JOIN users_document AS ud ON u.userId = ud.userId AND ud.isDeleted = 0
        LEFT JOIN ${process.env.KEY_DATABASE_NAME}.keyPair AS k ON k.userId = u.userId
        WHERE u.role = ?`;

    const queryParams = [role];

    // Handle search filter
    if (filter) {
        query += ` AND (
            CONCAT('CUS', LPAD(u.id, GREATEST(3, LENGTH(u.id)), '0')) LIKE ? OR 
            u.name LIKE ? OR 
            u.email LIKE ? OR 
            u.phoneNumber LIKE ?
        )`;
        const filterPattern = `%${filter}%`;
        queryParams.push(
            filterPattern,
            filterPattern,
            filterPattern,
            filterPattern
        );
    }

    if (progress) {
        query += ` AND progress = ?`;
        queryParams.push(progress);
    }

    // Restrict access for non-admin users
    if (userRole !== 'admin') {
        query +=
            userRole === 'introducer'
                ? ' AND u.createdBy = ?'
                : ' AND (u.createdBy = ? OR u.handlerId = ?)';
        queryParams.push(userId);
        if (userRole !== 'introducer') queryParams.push(userId);
    }

    // Group by user to aggregate document data properly
    query += ` GROUP BY u.userId`;

    // Handle status filter using HAVING
    if (status) {
        if (status === 'verified') {
            query += ` HAVING idVerified = 'verified' AND docStatus = 'verified'`;
        } else if (status === 'pending') {
            query += ` HAVING (idVerified != 'verified' OR docStatus != 'verified')`;
        }
    }

    // Order by user ID descending
    query += ` ORDER BY u.id DESC`;

    // Execute query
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
    u.progress,
    u.role,
    u.isTempPassword,
    u.createdBy, 
    u.createdAt, 
    u.updatedAt, 
    a.addressId,
    a.doorNo, 
    a.street, 
    a.city, 
    a.state, 
    a.country, 
    a.zipCode,
    a.latitude,
    a.longitude,

    -- Service Expiry JSON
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

    -- Documents JSON
    COALESCE((
        SELECT JSON_ARRAYAGG(
            JSON_OBJECT(
                'docId', ud.docId,
                'mortgageId', ud.mortgageId, 
                'mortgageIdVisible', LPAD(m.id, GREATEST(3, LENGTH(m.id)), '0'), 
                'uploadedBy', ud.uploadedBy,
                'docType', ud.docType,
                'url', ud.url,
                'status', ud.status,
                'createdAt', ud.createdAt,
                'updatedAt', ud.updatedAt
            )
        )
        FROM users_document AS ud
        LEFT JOIN mortgages AS m ON ud.mortgageId = m.mortgageId  
        WHERE ud.userId = u.userId AND ud.isDeleted=0
    ), JSON_ARRAY()) AS documents,

    -- ID Verification Status
    CASE 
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

    -- Document Verification Status
    CASE 
        WHEN (
            SELECT COUNT(*) 
            FROM users_document AS ud 
            WHERE ud.userId = u.userId 
                AND ud.isDeleted = 0 
                AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                AND ud.status = 'approved'
        ) >= 3 THEN 'verified'

        WHEN EXISTS (
            SELECT 1 
            FROM users_document AS ud 
            WHERE ud.userId = u.userId 
                AND ud.isDeleted = 0 
                AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                AND ud.status = 'rejected'
        ) THEN 'rejected'
        
        WHEN EXISTS (
            SELECT 1 
            FROM users_document AS ud 
            WHERE ud.userId = u.userId 
                AND ud.isDeleted = 0 
                AND ud.docType IN ('passport', 'drivingLicense', 'nationalID', 'bankStatement') 
                AND ud.status = 'approved'
        ) THEN 'underReview'
        
        ELSE 'pending'
    END AS docStatus

FROM users AS u 
LEFT JOIN addresses AS a ON a.userId = u.userId 
WHERE u.userId = ?`;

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
        mortgageId,
    }: {
        docId: string;
        uploadedBy: string;
        docType: string;
        url: string;
        mortgageId?: string;
    }
) => {
    const query = `INSERT INTO users_document (docId, userId, uploadedBy, docType, url, mortgageId) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE url = VALUES(url), status='pending'`;

    const queryResponse = await executeQuery(query, [
        docId,
        clientId,
        uploadedBy,
        docType,
        url,
        mortgageId,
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

export const updateProgressRepo = async ({
    clientIDs,
    progress,
}: {
    clientIDs: string[];
    progress: string;
}) => {
    const query = `UPDATE users SET progress = ? WHERE userId IN (?)`;

    const queryResponse = await executeQuery(query, [progress, clientIDs]);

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

export const getMortgageListRepo = async ({
    userId,
    filter,
}: {
    userId: string;
    filter?: string; // Optional filter parameter
}) => {
    // Base query
    let query = `
        SELECT 
            m.mortgageId, 
            CONCAT('M', LPAD(m.id, GREATEST(3, LENGTH(m.id)), '0')) AS mortgageIdVisible, 
            m.userId, 
            m.type, 
            m.propertyType, 
            m.commercialType, 
            m.bedRooms, 
            m.propertyValue, 
            m.amount, 
            m.interest, 
            m.provider, 
            m.years, 
            m.months, 
            m.renewalDate, 
            m.issuedDate,
            a.doorNo, 
            a.street, 
            a.city, 
            a.state, 
            a.country, 
            a.zipCode 
        FROM mortgages AS m 
        LEFT JOIN addresses AS a ON a.addressId = m.addressId 
        WHERE m.isDeleted = 0 AND m.userId = ?`;

    const queryParams = [userId];

    if (filter) {
        query += ` AND (
            CONCAT('M', LPAD(m.id, GREATEST(3, LENGTH(m.id)), '0')) LIKE ? OR 
            m.type LIKE ? OR 
            m.propertyType LIKE ? OR 
            m.commercialType LIKE ? OR 
            m.propertyValue LIKE ? OR 
            m.amount LIKE ? OR 
            m.provider LIKE ?
        )`;
        const filterPattern = `%${filter}%`;
        queryParams.push(
            filterPattern,
            filterPattern,
            filterPattern,
            filterPattern,
            filterPattern,
            filterPattern,
            filterPattern
        );
    }

    // Execute the query
    const queryResponse = await executeQuery(query, queryParams);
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

export const updateMortgageRepo = async ({
    renewalDate,
    issuedDate,
    mortgageId,
}: {
    renewalDate: string;
    issuedDate: string;
    mortgageId: string;
}) => {
    const query = `UPDATE mortgages SET renewalDate=?, issuedDate=? WHERE mortgageId = ?`;

    const queryResponse = await executeQuery(query, [
        renewalDate,
        issuedDate,
        mortgageId,
    ]);

    return queryResponse?.affectedRows;
};
