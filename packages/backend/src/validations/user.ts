import * as yup from 'yup';

export const emailValidation = yup.object().shape({
    email: yup
        .string()
        .email('Email must be valid')
        .required('Email is required'),
});

export const phoneValidation = yup.object().shape({
    phoneNumber: yup.string().required('Phone number is required'),
});

export const passwordValidation = yup.object().shape({
    password: yup.string().required('Password is required'),
});

export const requestVerificationValidation = yup
    .object()
    .shape({
        email: yup.string().email('Email must be valid'),
        phoneNumber: yup.string(),
    })
    .test(
        'either-email-or-phoneNumber',
        'Either email or phoneNumber is required',
        (value) => {
            const { email, phoneNumber } = value || {};
            return !!email || !!phoneNumber;
        }
    );

export const updatePasswordValidation = yup
    .object()
    .shape({
        currentPassword: yup.string().required('Current password is required'),
    })
    .concat(passwordValidation);

export const serviceValidation = yup.object().shape({
    gasExp: yup.string(),
    buildingInsuranceExp: yup.string(),
    eCertificateExp: yup.string(),
    epcExp: yup.string(),
});

export const checkSourceValidation = yup
    .object()
    .shape({
        email: yup.string().email(),
        phoneNumber: yup.string(),
    })
    .test(
        'either-email-or-phoneNumber',
        'Either Email or Phonenumber is required',
        (value) => {
            const { email, phoneNumber } = value || {};
            return !!email || !!phoneNumber;
        }
    );

export const createUserValidation = yup
    .object()
    .shape({
        firstName: yup.string().required('First name is required'),
        lastName: yup.string().required('Last name is required'),
        // password: yup.string(),
        // providerId: yup.string(),
        profileURL: yup.string(),
        dob: yup.string().required('Date of birth is required'),
        doorNo: yup.string().required('Door no is required'),
        street: yup.string().required('Street is required'),
        city: yup.string().required('City is required'),
        state: yup.string().required('State is required'),
        zipCode: yup.string().required('Zip code is required'),
        country: yup.string().required('Country is required'),
    })
    .concat(emailValidation)
    .concat(phoneValidation)
    .concat(serviceValidation);
// .test(
//     'either-password-or-providerId',
//     'Either password or providerId is required',
//     (value) => {
//         const { password, providerId } = value || {};
//         return !!password || !!providerId;
//     }
// );

export const updateUserValidation = yup.object().shape({
    name: yup.string(),
    profileURL: yup.string(),
});

export const loginValidation = yup
    .object()
    .shape({
        password: yup.string().required('Password is required'),
    })
    .concat(emailValidation);

export const phoneVerificationValidation = yup
    .object()
    .shape({
        otp: yup.string().required('OTP is required'),
    })
    .concat(phoneValidation);

export const OTPVerifyValidation = yup.object().shape({
    source: yup.string().required('Source is required'),
    otp: yup.string().required('OTP is required'),
});

export const verificationRequestValidation =
    emailValidation.concat(phoneValidation);

export const userIdValidation = yup.object().shape({
    userId: yup.string().required('User ID is required'),
});

export const addressIdValidation = yup.object().shape({
    addressId: yup.string().required('Address ID is required'),
});

export const addressValidation = yup.object().shape({
    doorNo: yup.string().required('Door no is required'),
    street: yup.string().required('Street is required'),
    city: yup.string().required('City is required'),
    state: yup.string().required('State is required'),
    country: yup.string().required('Country is required'),
    postCode: yup.string().required('Postcode is required'),
    latitude: yup.string().required('Latitude is required'),
    longitude: yup.string().required('Longitude is required'),
});

export const createAddressValidation =
    addressValidation.concat(userIdValidation);

export const placeInputValidation = yup.object().shape({
    input: yup.string().required('Input is required'),
});

export const placeIdValidation = yup.object().shape({
    placeId: yup.string().required('Place ID validation'),
});

export const documentValidation = yup
    .object()
    .shape({
        docId: yup.string(),
        uploadType: yup
            .string()
            .oneOf(
                ['admin', 'user', 'caseWorker', 'introducer'],
                'uploadType should be one of "admin" or "user" or "caseWorker" or "introducer"'
            ),
        docType: yup.string().required('Document type is required'),
        url: yup.string().required('URL is required'),
    })
    .concat(userIdValidation);
