USE `ethics_finance`;

-- Users Table
CREATE TABLE
    `users` (
        `id` INT (11) AUTO_INCREMENT PRIMARY KEY,
        `userId` CHAR(40) NOT NULL UNIQUE, -- Use UUID
        `name` VARCHAR(250) NOT NULL,
        `email` VARCHAR(100) NOT NULL UNIQUE,
        `phoneNumber` VARCHAR(15) NOT NULL UNIQUE,
        `dob` DATE,
        `profileURL` VARCHAR(100) DEFAULT NULL,
        `status` ENUM ('active', 'inactive') NOT NULL DEFAULT 'active',
        `role` ENUM ('admin', 'introducer', 'caseWorker', 'user') NOT NULL DEFAULT 'user',
        `createdBy` CHAR(40) DEFAULT NULL, -- UUID of admin who created the user
        `handlerId` CHAR(40) DEFAULT NULL, -- UUID of handle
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

-- Verifications
CREATE TABLE
    `verifications` (
        `id` INT (11) AUTO_INCREMENT,
        `source` VARCHAR(255) NOT NULL UNIQUE, -- The actual source (email, phoneNumber)
        `verified` INT (11) NOT NULL DEFAULT 0,
        `code` CHAR(6),
        `isDeleted` INT (11) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP(),
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP() ON UPDATE CURRENT_TIMESTAMP(),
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

-- User service expiry
CREATE TABLE
    `service_expiry` (
        `id` INT (11) AUTO_INCREMENT PRIMARY KEY,
        `userId` CHAR(40) NOT NULL,
        `serviceName` VARCHAR(40) NOT NULL, -- gas, building insurance, e-certificate, epc
        `expiryAt` DATE NOT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE (`userId`, `serviceName`),
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );

-- User Assignment (User-Advisor Mapping)
CREATE TABLE
    `user_handler` (
        `id` INT (11) AUTO_INCREMENT PRIMARY KEY,
        `userId` CHAR(40) NOT NULL,
        `advisorId` CHAR(40) NOT NULL,
        `status` ENUM ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE (`userId`, `advisorId`), -- Ensure unique user-advisor pair
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE,
        FOREIGN KEY (`advisorId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );

-- User Addresses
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
        UNIQUE (`userId`, `addressId`)
    );

-- User Documents
CREATE TABLE
    `users_document` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `docId` CHAR(40) NOT NULL UNIQUE,
        `userId` CHAR(40) NOT NULL,
        `mortgageId` CHAR(40) DEFAULT NULL,
        `uploadedBy` CHAR(40) DEFAULT NULL, -- UUID of admin who created the user
        `docType` VARCHAR(40) NOT NULL,
        `url` TEXT NOT NULL, -- Use TEXT for long URLs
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

-- User Documents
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

-- Mortgages
CREATE TABLE
    `mortgages` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `createdBy` CHAR(40) DEFAULT NULL, -- UUID of admin who created the user
        `mortgageId` CHAR(40) NOT NULL,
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
        `bedRooms` TINYINT (1) NOT NULL,
        `propertyValue` DECIMAL(10, 2) NOT NULL,
        `amount` DECIMAL(10, 2) NOT NULL,
        `interest` DECIMAL(10, 2) NOT NULL,
        `provider` CHAR(40) NOT NULL,
        `years` INT(11) NOT NULL,
        `months` TINYINT NOT NULL,
        `renewalDate` DATE NOT NULL,
        `issuedDate` DATE DEFAULT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE
    );