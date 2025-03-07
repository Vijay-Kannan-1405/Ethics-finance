use `ethics_finance`;

-- Contact
CREATE TABLE
    `contacts` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `contactId` CHAR(40) NOT NULL UNIQUE, -- Use UUID
        `name` VARCHAR(250) NOT NULL,
        `email` VARCHAR(100) NOT NULL,
        `phoneNumber` VARCHAR(15) NOT NULL,
        `subject` VARCHAR(1024) DEFAULT NULL,
        `message` TEXT DEFAULT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );

-- Product transfer
CREATE TABLE
    `transfers` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `transferId` CHAR(40) NOT NULL UNIQUE, -- Use UUID
        `name` VARCHAR(250) NOT NULL,
        `email` VARCHAR(100) NOT NULL,
        `phoneNumber` VARCHAR(15) NOT NULL,
        `dob` DATE,
        `currentAddressId` CHAR(40) NOT NULL,
        `transferAddressId` CHAR(40) NOT NULL,
        `accountNumber` VARCHAR(250) NOT NULL,
        `balance` DECIMAL(10, 2) NOT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (`currentAddressId`) REFERENCES `addresses` (`addressId`) ON DELETE RESTRICT,
        FOREIGN KEY (`transferAddressId`) REFERENCES `addresses` (`addressId`) ON DELETE RESTRICT
    );

-- Chat response
CREATE TABLE
    `chat_responses` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `responseId` CHAR(40) NOT NULL UNIQUE, -- Use UUID
        `name` VARCHAR(250) NOT NULL,
        `email` VARCHAR(100) NOT NULL,
        `phoneNumber` VARCHAR(15) NOT NULL,
        `chat` TEXT NOT NULL,
        `isDeleted` TINYINT (1) NOT NULL DEFAULT 0,
        `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );