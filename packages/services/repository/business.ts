import { Request } from '../libraries/api';

//
export const addContact = (payload: {
    name: string;
    email: string;
    phoneNumber: string;
    subject: string;
    message: string;
}) =>
    Request(
        {
            method: 'POST',
            url: `/v1/business/contact`,
        },
        payload
    ).then(async (res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const addTransfer = (payload: {
    name: string;
    email: string;
    phoneNumber: string;
    dob: string;
    accountNumber: string;
    balance: number;
    currentDoorNo: string;
    currentStreet: string;
    currentCity: string;
    currentState: string;
    currentCountry: string;
    currentZipCode: string;
    currentLatitude?: string;
    currentLongitude?: string;
    transferDoorNo: string;
    transferStreet: string;
    transferCity: string;
    transferState: string;
    transferCountry: string;
    transferZipCode: string;
    transferLatitude?: string;
    transferLongitude?: string;
}) =>
    Request(
        {
            method: 'POST',
            url: `/v1/business/transfer`,
        },
        payload
    ).then(async (res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const addChatResponse = (payload: {
    name: string;
    email: string;
    phoneNumber: string;
    chat: string;
}) =>
    Request(
        {
            method: 'POST',
            url: `/v1/business/submit-chat`,
        },
        payload
    ).then(async (res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });
