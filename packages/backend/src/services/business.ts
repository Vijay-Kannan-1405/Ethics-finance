import { IService } from '../handler/middleware';
import { createError } from '../handler/error';

//
import messages from '../utils/messages';
import {
    addChatResponseRepo,
    addContactRepo,
    addTransferRepo,
} from '../../src/repository/business';
import { generateId } from '../../src/utils';
import { createAddressRepo } from '../../src/repository/user';
import { sendMail } from '../../src/utils/mail';

//
export const addContactService: IService<string> = async (data) => {
    const contactId = `CONT-${generateId()}`;
    const result = await addContactRepo({
        contactId,
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        subject: data.subject,
        message: data.message,
    });

    if (!result) throw createError(400, messages.responses.contactFailed);

    // Send email to admin
    await sendMail(
        `${process.env.MAIN_PATH}/templates/addContactEmailTemplate.ejs`,
        {
            contactId,
            data,
            timestamp: new Date().toISOString(),
            year: new Date().getFullYear(),
            companyName: 'Your Company Name', // Replace with actual company name or env variable
        },
        {
            to: process.env.ADMIN_EMAIL, // Admin email from environment variable
            subject: 'New Contact Submission Received',
        }
    );

    return messages.responses.contactCreated;
};

export const addTransferService: IService<string> = async (data) => {
    const transferId = `TRNF-${generateId()}`;

    const currentAddressId = `ADD-${generateId()}`;
    const currentAddressResult = await createAddressRepo({
        addressId: currentAddressId,
        userId: transferId,
        doorNo: data.currentDoorNo,
        street: data.currentStreet,
        city: data.currentCity,
        state: data.currentState,
        country: data.currentCountry,
        zipCode: data.currentZipCode,
        latitude: data.currentLatitude,
        longitude: data.currentLongitude,
    });

    if (!currentAddressResult)
        throw createError(400, messages.responses.transferFailed);

    const transferAddressId = `ADD-${generateId()}`;
    const transferAddressResult = await createAddressRepo({
        addressId: transferAddressId,
        userId: transferId,
        doorNo: data.transferDoorNo,
        street: data.transferStreet,
        city: data.transferCity,
        state: data.transferState,
        country: data.transferCountry,
        zipCode: data.transferZipCode,
        latitude: data.transferLatitude,
        longitude: data.transferLongitude,
    });

    if (!transferAddressResult)
        throw createError(400, messages.responses.transferFailed);

    const result = await addTransferRepo({
        transferId,
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        dob: data.dob, // Fixed typo: data.db -> data.dob
        currentAddressId,
        transferAddressId,
        accountNumber: data.accountNumber,
        balance: data.balance,
    });

    if (!result) throw createError(400, messages.responses.transferFailed);

    // Send email to admin
    await sendMail(
        `${process.env.MAIN_PATH}/templates/addTransferEmailTemplate.ejs`,
        {
            transferId,
            data,
            currentAddressId,
            transferAddressId,
            timestamp: new Date().toISOString(),
            year: new Date().getFullYear(),
            companyName: 'Your Company Name', // Replace with actual company name or env variable
        },
        {
            to: process.env.ADMIN_EMAIL, // Admin email from environment variable
            subject: 'New Transfer Request Submitted',
        }
    );

    return messages.responses.transferCreated;
};
export const addChatResponseService: IService<string> = async (data) => {
    const responseId = `RESP-${generateId()}`;
    const result = await addChatResponseRepo({
        responseId,
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        chat: data.chat,
    });

    if (!result) throw createError(400, messages.responses.chatFailed);

    // Send email to admin
    await sendMail(
        `${process.env.MAIN_PATH}/templates/addChatResponseEmailTemplate.ejs`,
        {
            responseId,
            data,
            timestamp: new Date().toISOString(),
            year: new Date().getFullYear(),
            companyName: 'Your Company Name', // Replace with actual company name or env variable
        },
        {
            to: process.env.ADMIN_EMAIL, // Admin email from environment variable
            subject: 'New Chat Response Submitted',
        }
    );

    return messages.responses.chatSubmitted;
};
