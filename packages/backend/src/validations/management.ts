import * as yup from 'yup';
import { serviceValidation } from './user';

//
export const clientIdValidation = yup.object().shape({
    clientId: yup.string().required('Client ID is required'),
});

export const handlerIdValidation = yup.object().shape({
    handlerId: yup.string().required('Client ID is required'),
});

export const docIdValidation = yup.object().shape({
    docId: yup.string().required('Doc ID is required'),
});

export const updateUserValidation = yup
    .object()
    .shape({
        name: yup.string().required('First name is required'),
        dob: yup.string().required('Date of birth is required'),
        status: yup
            .string()
            .oneOf(
                ['active', 'inactive'],
                'Status should be `active` or `inactive`'
            ),
        role: yup
            .string()
            .oneOf(
                ['admin', 'user', 'caseWorker', 'introducer'],
                'role should be one of "admin" or "user" or "caseWorker" or "introducer"'
            ),
    })
    .concat(clientIdValidation);

export const updateServiceValidation =
    serviceValidation.concat(clientIdValidation);

export const documentValidation = yup
    .object()
    .shape({
        docId: yup.string(),
        docType: yup.string().required('Document type is required'),
        url: yup.string().required('URL is required'),
    })
    .concat(clientIdValidation);

export const docStatusValidation = yup
    .object()
    .shape({
        status: yup.string().required('Status is required'),
    })
    .concat(docIdValidation);

export const handlerValidation = yup
    .object()
    .shape({
        clientIDs: yup
            .array()
            .of(yup.string().required('Client ID is required'))
            .min(1, 'Minimum one client ID is required'),
    })
    .concat(handlerIdValidation);

export const roleValidation = yup.object().shape({
    clientIDs: yup
        .array()
        .of(yup.string().required('Client ID is required'))
        .min(1, 'Minimum one client ID is required'),
    role: yup
        .string()
        .oneOf(
            ['admin', 'user', 'caseWorker', 'introducer'],
            'role should be one of "admin" or "user" or "caseWorker" or "introducer"'
        ),
});

export const progressValidation = yup.object().shape({
    clientIDs: yup
        .array()
        .of(yup.string().required('Client ID is required'))
        .min(1, 'Minimum one client ID is required'),
    progress: yup
        .string()
        .oneOf(
            [
                'unActivated',
                'mortgageEnquiry',
                'mortgageCertificateSent',
                'applicationSubmitted',
                'valuation&Survey',
                'offerIssued',
                'exchangeContracts',
            ],
            'role should be one of "unActivated" or "mortgageEnquiry" or "mortgageCertificateSent" or "applicationSubmitted" or "valuation&Survey" or "offerIssued" or "exchangeContracts"'
        ),
});

export const mortgageIdValidation = yup.object().shape({
    mortgageId: yup.string().required('Mortgage ID is required'),
});

export const createMortgageValidation = yup
    .object()
    .shape({
        type: yup
            .string()
            .oneOf(
                ['residential', 'investment', 'commercial', 'business'],
                'Type should be "residencial" or "investment" or "commercial" or "business"'
            )
            .required('Type is required'),
        propertyType: yup.string(),
        commercialType: yup.string(),
        bedRooms: yup.number(),
        propertyValue: yup.number(),
        amount: yup.number().required('Amount is required'),
        interest: yup.number().required('Interest is required'),
        provider: yup.string().required('Provider is required'),
        years: yup.number().required('Years is required'),
        months: yup.number().required('Months is required'),
        renewalDate: yup.string().required('Renewal date is required'),
        doorNo: yup.string().required('Door no is required'),
        street: yup.string().required('Street is required'),
        city: yup.string().required('City is required'),
        state: yup.string().required('State is required'),
        zipCode: yup.string().required('Zip code is required'),
        country: yup.string().required('Country is required'),
    })
    .concat(clientIdValidation);
