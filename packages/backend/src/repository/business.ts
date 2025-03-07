import { executeQuery } from '../handler/db.ts';

//
export const addContactRepo = async ({
    contactId,
    name,
    email,
    phoneNumber,
    subject,
    message,
}: {
    contactId: string;
    name: string;
    email: string;
    phoneNumber: string;
    subject: string;
    message: string;
}) => {
    const query = `INSERT INTO contacts (contactId, name, email, phoneNumber, subject, message) VALUES (?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        contactId,
        name,
        email,
        phoneNumber,
        subject,
        message,
    ]);

    return queryResponse.affectedRows;
};

export const addTransferRepo = async ({
    transferId,
    name,
    email,
    phoneNumber,
    dob,
    currentAddressId,
    transferAddressId,
    accountNumber,
    balance,
}: {
    transferId: string;
    name: string;
    email: string;
    phoneNumber: string;
    dob: string;
    currentAddressId: string;
    transferAddressId: string;
    accountNumber: string;
    balance: number;
}) => {
    const query = `INSERT INTO transfers (transferId, name, email, phoneNumber, dob, currentAddressId, transferAddressId, accountNumber, balance) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        transferId,
        name,
        email,
        phoneNumber,
        dob,
        currentAddressId,
        transferAddressId,
        accountNumber,
        balance,
    ]);

    return queryResponse;
};

export const addChatResponseRepo = async ({
    responseId,
    name,
    email,
    phoneNumber,
    chat,
}: {
    responseId: string;
    name: string;
    email: string;
    phoneNumber: string;
    chat: string;
}) => {
    const query = `INSERT INTO chat_responses (responseId, name, email, phoneNumber, chat) VALUES (?, ?, ?, ?, ?)`;

    const queryResponse = await executeQuery(query, [
        responseId,
        name,
        email,
        phoneNumber,
        chat,
    ]);

    return queryResponse;
};
