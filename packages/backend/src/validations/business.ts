import * as yup from 'yup';
import { emailValidation, phoneValidation } from './user';

//
export const contactValidation = yup
    .object()
    .shape({
        name: yup.string().required('Name is required'),
        subject: yup.string().required('Subject is required'),
        message: yup.string().required('Message is required'),
    })
    .concat(emailValidation)
    .concat(phoneValidation);

export const transferValidation = yup
    .object()
    .shape({
        name: yup.string().required('Name is required'),
        dob: yup.string().required('DOB is required'),
        accountNumber: yup.string().required('Account number is required'),
        balance: yup.number().required('Balance is required'),
        currentDoorNo: yup.string().required('Current door no is required'),
        currentStreet: yup.string().required('Current street is required'),
        currentCity: yup.string().required('Current city is required'),
        currentState: yup.string().required('Current state is required'),
        currentCountry: yup.string().required('Current country is required'),
        currentZipCode: yup.string().required('Current zipcode is required'),
        currentLatitude: yup.string(),
        currentLongitude: yup.string(),
        transferDoorNo: yup.string().required('Transfer door no is required'),
        transferStreet: yup.string().required('Transfer street is required'),
        transferCity: yup.string().required('Transfer city is required'),
        transferState: yup.string().required('Transfer state is required'),
        transferCountry: yup.string().required('Transfer country is required'),
        transferZipCode: yup.string().required('Transfer zipcode is required'),
        transferLatitude: yup.string(),
        transferLongitude: yup.string(),
    })
    .concat(emailValidation)
    .concat(phoneValidation);

export const chatResponseValidation = yup
    .object()
    .shape({
        name: yup.string().required('Name is required'),
        chat: yup.string().required('Chat is required'),
    })
    .concat(emailValidation)
    .concat(phoneValidation);
