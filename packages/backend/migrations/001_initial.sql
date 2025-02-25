USE `ethics_finance`;

SET GLOBAL sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY',''));

-- Users Table (must come first as it’s referenced by many tables)
CREATE TABLE
    `users` (
        `id` INT (11) AUTO_INCREMENT PRIMARY KEY,
        `userId` CHAR(40) NOT NULL UNIQUE, -- Use UUID
        `name` VARCHAR(250) NOT NULL,
        `email` VARCHAR(100) NOT NULL UNIQUE,
        `phoneNumber` VARCHAR(15) NOT NULL UNIQUE,
        `dob` DATE,
        `profileURL` VARCHAR(100) DEFAULT NULL,
        `progress` ENUM (
            'unActivated',
            'mortgageEnquiry',
            'mortgageCertificateSent',
            'applicationSubmitted',
            'valuation&Survey',
            'offerIssued',
            'exchangeContracts'
        ) NOT NULL DEFAULT 'unActivated',
        `status` ENUM ('active', 'inactive') NOT NULL DEFAULT 'active',
        `role` ENUM ('admin', 'introducer', 'caseWorker', 'user') NOT NULL DEFAULT 'user',
        `createdBy` CHAR(40) DEFAULT NULL, -- UUID of admin who created the user
        `handlerId` CHAR(40) DEFAULT NULL, -- UUID of handler
        `passwordHash` BINARY(60) NOT NULL, -- More efficient for bcrypt hashes
        `secretKey` CHAR(64) NOT NULL, -- SHA256 hash for security token
        `resetPasswordKey` CHAR(64) DEFAULT NULL,
        `failedAttempts` INT (11) NOT NULL DEFAULT 0,
        `isSuspended` TINYINT (1) NOT NULL DEFAULT 0,
        `suspendedAt` TIMESTAMP NULL DEFAULT NULL,
        `isTempPassword` TINYINT (1) NOT NULL DEFAULT 1,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX (`email`),
        INDEX (`phoneNumber`),
        INDEX (`status`),
        FOREIGN KEY (`createdBy`) REFERENCES `users` (`userId`) ON DELETE SET NULL,
        FOREIGN KEY (`handlerId`) REFERENCES `users` (`userId`) ON DELETE SET NULL
    );

LOCK TABLES `users` WRITE;

INSERT INTO
    `users`
VALUES
    (
        1,
        'USR-sjnq6apfldglalrgldveuxnbyhwy7vh0',
        'Admin',
        'admin@gmail.com',
        '+123456789',
        '2000-01-01',
        NULL,
        'active',
        'admin',
        NULL,
        NULL,
        '$2a$10$1YmUWZUGEVh1he4e98pLUuoBjqMepRhxI8YAU68SvIqIxekbaEGOO',
        '4ecuyapv2x',
        NULL,
        0,
        0,
        NULL,
        0,
        0,
        '2025-01-26 03:23:15',
        '2025-01-26 05:16:56'
    );

UNLOCK TABLES;

-- Verifications Table (no foreign keys, can stay as is)
CREATE TABLE
    `verifications` (
        `id` INT (11) AUTO_INCREMENT,
        `source` VARCHAR(255) NOT NULL UNIQUE,
        `verified` INT (11) NOT NULL DEFAULT 0,
        `code` CHAR(6),
        `isDeleted` INT (11) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (`id`)
    );

LOCK TABLES `verifications` WRITE;

INSERT INTO
    `verifications`
VALUES
    (
        1,
        'admin@gmail.com',
        1,
        '',
        0,
        '2025-01-26 03:23:05',
        '2025-01-26 03:23:15'
    );

UNLOCK TABLES;

CREATE INDEX idx_source ON `verifications` (`source`);

-- User Service Expiry Table (references users)
CREATE TABLE
    `service_expiry` (
        `id` INT (11) AUTO_INCREMENT PRIMARY KEY,
        `userId` CHAR(40) NOT NULL,
        `serviceName` VARCHAR(40) NOT NULL,
        `expiryAt` DATE NOT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE (`userId`, `serviceName`),
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );

-- User Handler Table (references users)
CREATE TABLE
    `user_handler` (
        `id` INT (11) AUTO_INCREMENT PRIMARY KEY,
        `userId` CHAR(40) NOT NULL,
        `advisorId` CHAR(40) NOT NULL,
        `status` ENUM ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE (`userId`, `advisorId`),
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
        FOREIGN KEY (`advisorId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );

-- Addresses Table (references users; no dependency on mortgages yet)
CREATE TABLE
    `addresses` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `addressId` CHAR(40) NOT NULL UNIQUE,
        `userId` CHAR(40) NOT NULL,
        `doorNo` VARCHAR(40) NOT NULL,
        `street` VARCHAR(255) NOT NULL,
        `city` VARCHAR(100) NOT NULL,
        `state` VARCHAR(100),
        `country` VARCHAR(100) NOT NULL,
        `zipCode` VARCHAR(20) NOT NULL,
        `latitude` DECIMAL(10, 8) NOT NULL,
        `longitude` DECIMAL(11, 8) NOT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE (`userId`, `addressId`),
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );

-- Mortgages Table (references users and potentially addresses)
CREATE TABLE
    `mortgages` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `createdBy` CHAR(40) DEFAULT NULL,
        `mortgageId` CHAR(40) NOT NULL UNIQUE, -- Changed to UNIQUE since it’s referenced
        `userId` CHAR(40) NOT NULL,
        `type` ENUM (
            'residential',
            'investment',
            'commercial',
            'business'
        ) NOT NULL,
        `addressId` CHAR(40) NOT NULL,
        `propertyType` ENUM (
            'detached',
            'semi-detached',
            'terraced',
            'flat',
            'bungalow',
            'commercial'
        ) DEFAULT NULL,
        `commercialType` ENUM ('shop', 'office', 'restaurant', 'unit') DEFAULT NULL,
        `bedRooms` TINYINT (1) DEFAULT NULL,
        `propertyValue` DECIMAL(10, 2) NOT NULL,
        `amount` DECIMAL(10, 2) NOT NULL,
        `interest` DECIMAL(10, 2) NOT NULL,
        `provider` CHAR(40) NOT NULL,
        `years` INT (11) NOT NULL,
        `months` TINYINT NOT NULL,
        `renewalDate` DATE NOT NULL,
        `issuedDate` DATE DEFAULT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
        FOREIGN KEY (`createdBy`) REFERENCES `users` (`userId`) ON DELETE SET NULL,
        FOREIGN KEY (`addressId`) REFERENCES `addresses` (`addressId`) ON DELETE CASCADE
    );

-- Users Document Table (references users and mortgages)
CREATE TABLE
    `users_document` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `docId` CHAR(40) NOT NULL UNIQUE,
        `userId` CHAR(40) NOT NULL,
        `mortgageId` CHAR(40) DEFAULT NULL,
        `uploadedBy` CHAR(40) DEFAULT NULL,
        `docType` VARCHAR(40) NOT NULL,
        `url` TEXT NOT NULL,
        `status` ENUM ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
        `verifiedUserId` CHAR(40) DEFAULT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
        FOREIGN KEY (`uploadedBy`) REFERENCES `users` (`userId`) ON DELETE SET NULL,
        FOREIGN KEY (`verifiedUserId`) REFERENCES `users` (`userId`) ON DELETE SET NULL,
        FOREIGN KEY (`mortgageId`) REFERENCES `mortgages` (`mortgageId`) ON DELETE SET NULL
    );

-- Messages Table (references users)
CREATE TABLE
    `messages` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `conversationId` CHAR(100) NOT NULL,
        `senderId` CHAR(40) NOT NULL,
        `receiverId` CHAR(40) NOT NULL,
        `encryptedData` TEXT DEFAULT NULL,
        `iv` TEXT DEFAULT NULL,
        `senderSymmetricKey` TEXT DEFAULT NULL,
        `receiverSymmetricKey` TEXT DEFAULT NULL,
        `isRead` TINYINT (1) NOT NULL DEFAULT 0,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (`senderId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
        FOREIGN KEY (`receiverId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );

-- Notifications
CREATE TABLE `notifications` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `notificationId` CHAR(40) NOT NULL UNIQUE, -- UUID-like identifier
    `senderId` CHAR(40) DEFAULT NULL, -- Who triggered it (e.g., admin or system)
    `receiverId` TEXT NOT NULL, -- Who receives it
    `type` ENUM('client_added', 'document_uploaded', 'case_updated', 'renewal_due', 'system') NOT NULL, -- Notification type
    `message` VARCHAR(255) NOT NULL, -- Short message (e.g., "New client added")
    `relatedId` TEXT DEFAULT NULL, -- Link to related entity (e.g., userId, mortgageId)
    `isDeleted` TINYINT(1) NOT NULL DEFAULT 0,
    `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`senderId`) REFERENCES `users` (`userId`) ON DELETE SET NULL,
    FOREIGN KEY (`receiverId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
    INDEX (`receiverId`, `isRead`) -- For fetching unread notifications
);