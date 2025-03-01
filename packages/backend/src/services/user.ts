import { IService } from '../../src/handler/middleware';
import { createError } from '../../src/handler/error';
import {
    generatePasswordHash,
    verifyPassword,
} from '../../src/libraries/passwordGenerator';
import { generateToken } from '../../src/libraries/tokenGenerator';
import {
    addressListRepo,
    checkUserVerifiedRepo,
    createAddressRepo,
    createUserBulkServiceRepo,
    createUserRepo,
    deleteAddressRepo,
    getLocalUserByIdRepo,
    getMessagesRepo,
    getOTPRepo,
    getUserByIdRepo,
    getUserBySourceRepo,
    increaseFailedAttemptRepo,
    IUser,
    updateAddressRepo,
    updateDocumentRepo,
    // updateEmailVerification,
    updatePasswordByKeyRepo,
    updatePasswordRepo,
    updateResetPasswordKeyRepo,
    updateSecretKeyRepo,
    updateUserRepo,
    updateVerificationOTPRepo,
    updateVerificationRepo,
    verifySourceOTPRepo,
} from '../../src/repository/user';
import {
    generateSecretKey,
    generateId,
    generatePassword,
} from '../../src/utils';
import { sendMail } from '../../src/utils/mail';
// import { sendOTP } from '../../src/libraries/aws';

//
import messages from '../utils/messages';
import { getKeyPairService } from './security';
import { getReceiversRepo } from '../../src/repository/utils';
import { addNotificationService } from './utils';

//
export const checkSourceService: IService<string> = async (data) => {
    if (data.phoneNumber) {
        const userPhone = await getUserBySourceRepo({
            phoneNumber: data.phoneNumber,
        });
        if (userPhone)
            throw createError(400, messages.responses.userPhoneAlreadyExist);
    }

    const userEmail = await getUserBySourceRepo({
        email: data.email,
    });
    if (userEmail)
        throw createError(400, messages.responses.userEmailAlreadyExist);

    return messages.responses.userNotFound;
};

export const createUserService: IService<string> = async (data) => {
    if (data.phoneNumber) {
        const userPhone = await getUserBySourceRepo({
            phoneNumber: data.phoneNumber,
        });
        if (userPhone)
            throw createError(400, messages.responses.userPhoneAlreadyExist);
    }

    const userEmail = await getUserBySourceRepo({
        email: data.email,
    });
    if (userEmail)
        throw createError(400, messages.responses.userEmailAlreadyExist);

    const emailVerificationResult = await updateVerificationRepo(
        data.email,
        'email',
        data.emailOTP
    );
    if (!emailVerificationResult)
        throw createError(
            400,
            `Email ${messages.responses.otpVerificationFailed}`
        );

    const phoneVerificationResult = await updateVerificationRepo(
        data.phoneNumber,
        'phone',
        data.phoneOTP
    );
    if (!phoneVerificationResult)
        throw createError(
            400,
            `Phone ${messages.responses.otpVerificationFailed}`
        );

    const userId = `USR-${generateId()}`;
    const secretKey = generateSecretKey();
    const password = generatePassword();
    const passwordHash = await generatePasswordHash(password);
    const result = await createUserRepo({
        userId,
        secretKey,
        passwordHash,
        name: `${data.firstName} ${data.lastName}`,
        dob: data.dob,
        email: data.email,
        phoneNumber: data.phoneNumber,
        profileURL: data.profileURL,
        createdBy: data.userId || null,
    });
    if (!result) throw createError(400, messages.responses.failedToCreateUser);

    const addressId = `ADD-${generateId()}`;
    await createAddressRepo({
        addressId,
        userId,
        doorNo: data.doorNo,
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        zipCode: data.zipCode,
        latitude: data.latitude,
        longitude: data.longitude,
    });

    const services: string[][] = [];
    if (data.gasExp) services.push([userId, 'Gas', data.gasExp]);
    if (data.buildingInsuranceExp)
        services.push([
            userId,
            'Building Insurance',
            data.buildingInsuranceExp,
        ]);
    if (data.eCertificateExp)
        services.push([userId, 'E certificate', data.eCertificateExp]);
    if (data.epcExp) services.push([userId, 'EPC', data.epcExp]);
    if (services.length) await createUserBulkServiceRepo(services);

    await sendMail(
        `${process.env.MAIN_PATH}/templates/accountCreated.ejs`,
        {
            title: 'Account created',
            name: `${data.firstName} ${data.lastName}`,
            brokerName: '',
            password,
            appStoreLink: process.env.APP_STORE_LINK!,
            playStoreLink: process.env.PLAY_STORE_LINK!,
        },
        {
            to: data.email,
            subject: `Welcome to ${process.env.APP_NAME}`,
        }
    );

    await getKeyPairService({ userId });

    const receivers = await getReceiversRepo({ admin: true });
    await addNotificationService({
        senderId: data.userId || userId,
        receiverId: JSON.stringify(receivers),
        type: 'newClient',
        message: `${data.firstName} ${data.lastName} joined`,
        relatedId: userId,
    });

    return messages.responses.userCreated;
};

export const loginService: IService<{
    refreshToken: string;
    accessToken: string;
}> = async (data) => {
    const user = await getUserBySourceRepo({
        email: data.email,
    });

    if (!user) throw createError(400, messages.responses.userNotFound);

    if (!user.passwordHash)
        throw createError(400, messages.responses.noPasswordAuth);

    if (user.isSuspended) {
        const suspendTime = +process.env.ACCOUNT_SUSPEND_MINUTE! || 5;
        const suspendedAt = new Date(user.suspendedAt).getTime();
        const now = Date.now();
        const timeDiff = Math.floor((now - suspendedAt) / (1000 * 60));
        const remainingTime = suspendTime - timeDiff;
        if (timeDiff < suspendTime)
            throw createError(
                400,
                messages.responses.accountSuspended(remainingTime)
            );
    }

    const isPasswordVerified = await verifyPassword(
        data.password,
        user.passwordHash.toString()
    );
    if (!isPasswordVerified) {
        await increaseFailedAttemptRepo(user.userId);
        throw createError(400, messages.responses.invalidCred);
    }

    const isVerified = await checkUserVerified(user);
    if (!isVerified) throw createError(400, messages.responses.unverifiedUser);

    const payload = {
        userId: user.userId,
        secretKey: user.secretKey,
    };

    const newRefreshToken = await generateToken({
        ...payload,
        lastUsed: Date.now(),
    });

    const newAccessToken = await generateToken(payload);

    return { refreshToken: newRefreshToken, accessToken: newAccessToken };
};

export const getUserService: IService<Record<string, string>> = async (
    data
) => {
    const userDetail = await getUserByIdRepo(data.userId);
    return userDetail;
};

export const requestVerificationService: IService<string> = async (data) => {
    const response = { email: '', phoneNumber: '' };
    // if (data.email) {
    //     const user = await getUserBySourceRepo({
    //         email: data.email,
    //     });

    //     const verification = true;

    //     const result = await updateEmailVerification(data.email);

    //     if (!result) throw createError(400, messages.responses.mailFailed);

    //     const verificationToken = await generateToken(
    //         {
    //             userId: user.userId,
    //             email: data.email,
    //         },
    //         verification
    //     );
    //     const emailVerificationLink = `${process.env.PROTOCOL}://${process.env.DOMAIN}/${process.env.VERIFICATION_URL}${verificationToken}`;

    //     await sendMail(
    //         `${process.env.MAIN_PATH}/templates/verification.ejs`,
    //         {
    //             title: 'Email verification',
    //             name: user.name,
    //             verificationLink: emailVerificationLink,
    //         },
    //         {
    //             to: user.email,
    //             subject: `Welcome to ${process.env.APP_NAME}`,
    //         }
    //     );

    //     response.email =
    //         process.env.MODE === 'development'
    //             ? verificationToken
    //             : messages.responses.mailSent;
    // }
    if (data.email) {
        const codeResult = await getOTPRepo(data.email);
        const otp =
            codeResult?.code || Math.random().toString().substring(2, 8);

        await sendMail(
            `${process.env.MAIN_PATH}/templates/verification.ejs`,
            {
                title: 'Email OTP verification',
                otp,
            },
            {
                to: data.email,
                subject: `Email OTP`,
            }
        );

        const result = await updateVerificationOTPRepo(data.email, otp);

        if (!result) throw createError(400, messages.responses.otpFailed);

        response.email =
            process.env.MODE === 'development'
                ? otp
                : messages.responses.otpSent;
    }
    if (data.phoneNumber) {
        const codeResult = await getOTPRepo(data.email);
        const otp =
            codeResult?.code || Math.random().toString().substring(2, 8);

        // if (process.env.MODE !== 'development') {
        //     const res = await sendOTP(data.phoneNumber, otp);

        //     if (!res) throw createError(400, messages.responses.otpFailed);
        // } else {
        await sendMail(
            `${process.env.MAIN_PATH}/templates/verification.ejs`,
            {
                title: 'Mobile OTP verification',
                otp,
            },
            {
                to: data.email,
                subject: `Mobile OTP`,
            }
        );
        // }

        const result = await updateVerificationOTPRepo(data.phoneNumber, otp);

        if (!result) throw createError(400, messages.responses.otpFailed);

        response.phoneNumber =
            process.env.MODE === 'development'
                ? otp
                : messages.responses.otpSent;
    }

    return Object.values(response).join(' ').trim();
};

export const verifyOTPService: IService<boolean> = async (payload) => {
    const result = await verifySourceOTPRepo(payload.source, payload.otp);

    if (!result) throw createError(400, messages.responses.incorrectOTP);

    return !!result;
};

export const verificationEmailService: IService<string> = async (payload) => {
    await updateVerificationRepo(payload.email, 'email');

    return messages.responses.verified;
};

export const verificationPhoneService: IService<string> = async (payload) => {
    await updateVerificationRepo(payload.phoneNumber, 'phone', payload.otp);

    return messages.responses.verified;
};

export const forgotPasswordService: IService<string> = async (data) => {
    const user = await getUserBySourceRepo({
        email: data.email,
    });

    if (!user) throw createError(400, messages.responses.userNotFound);

    const isVerified = await checkUserVerified(user);
    if (!isVerified) throw createError(400, messages.responses.unverifiedUser);

    const verification = true;
    const resetPasswordKey = generateSecretKey();
    const token = await generateToken(
        {
            userId: user.userId,
            resetPasswordKey,
        },
        verification
    );

    const result = await updateResetPasswordKeyRepo(
        resetPasswordKey,
        user.userId
    );

    if (!result) throw createError(400, messages.responses.failed);

    const resetPasswordLink = `${process.env.PROTOCOL}://${process.env.DOMAIN}/${process.env.RESET_PASSWORD_URL}${token}`;

    await sendMail(
        `${process.env.MAIN_PATH}/templates/reset-password.ejs`,
        {
            title: 'Reset your password',
            name: user.name,
            resetLink: resetPasswordLink,
        },
        {
            to: user.email,
            subject: 'Reset your password',
        }
    );

    return process.env.MODE === 'development'
        ? token
        : messages.responses.mailSent;
};

export const changePasswordService: IService<string> = async (data) => {
    const user = await getLocalUserByIdRepo(data.userId);
    const secretKey = generateSecretKey();

    if (!user) throw createError(400, messages.responses.userNotFound);

    const isPasswordVerified = await verifyPassword(
        data.password,
        user.passwordHash.toString()
    );

    if (isPasswordVerified)
        throw createError(400, messages.responses.previousPasswordError);

    const passwordHash = await generatePasswordHash(data.password);

    const result = await updatePasswordByKeyRepo(
        passwordHash,
        user.userId,
        secretKey,
        data.resetPasswordKey
    );

    if (!result)
        throw createError(400, messages.responses.passwordChangeFailed);

    return messages.responses.passwordChanged;
};

export const updatePasswordService: IService<string> = async (data) => {
    const user = await getLocalUserByIdRepo(data.userId);

    if (!user) throw createError(400, messages.responses.userNotFound);

    const isPasswordVerified = await verifyPassword(
        data.currentPassword,
        user.passwordHash.toString()
    );

    if (!isPasswordVerified)
        throw createError(400, messages.responses.passwordDoesNotMatch);

    const passwordHash = await generatePasswordHash(data.password);

    const result = await updatePasswordRepo(passwordHash, user.userId);

    if (!result)
        throw createError(400, messages.responses.passwordChangeFailed);

    return messages.responses.passwordChanged;
};

export const logoutService: IService<string> = async (data) => {
    const secretKey = generateSecretKey();

    await updateSecretKeyRepo(secretKey, data.userId);

    return '';
};

export const updateUserService: IService<string> = async (data) => {
    const result = await updateUserRepo(data.userId, {
        name: data.name,
        dob: data.dob,
        profileURL: data.profileURL,
    });

    if (!result) throw createError(400, messages.responses.userUpdateFailed);

    return messages.responses.userUpdated;
};

/** ADDRESS CRUD **/
export const createAddressService: IService<string> = async (data) => {
    const addresses = await addressListRepo(data.userId);

    if (addresses.length === 4)
        throw createError(400, messages.responses.maxAddressReached);

    const addressId = `ADD-${generateId()}`;

    const result = await createAddressRepo({
        addressId,
        userId: data.userId,
        doorNo: data.doorNo,
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        zipCode: data.zipCode,
        latitude: data.latitude,
        longitude: data.longitude,
    });

    if (!result) throw createError(400, messages.responses.createAddressFailed);

    return messages.responses.addressCreated;
};

export const addressListService: IService<Record<string, string>[]> = async (
    data
) => {
    const result = await addressListRepo(data.userId);
    return result;
};

export const updateAddressService: IService<string> = async (data) => {
    const result = await updateAddressRepo(data.addressId, {
        doorNo: data.doorNo,
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        zipCode: data.zipCode,
        latitude: data.latitude,
        longitude: data.longitude,
    });

    if (!result) throw createError(400, messages.responses.addressUpdateFailed);

    return messages.responses.addressUpdated;
};

export const deleteAddressService: IService<string> = async (data) => {
    const result = await deleteAddressRepo(data.addressId);

    if (!result) throw createError(400, messages.responses.addressDeleteFailed);

    return messages.responses.addressDeleted;
};

export const updateDocumentService: IService<string> = async (data) => {
    const docId = data.docId || `DOC-${generateId()}`;

    const result = await updateDocumentRepo(data.userId, {
        docId,
        uploadedBy: data.userId,
        docType: data.docType,
        url: data.url,
    });

    if (!result) throw createError(400, messages.responses.userDocUpdateFailed);

    return messages.responses.userDocUpdated;
};

export const getMessagesService: IService<any> = async (data) => {
    const result = await getMessagesRepo(data.userId);

    const formatMessages: any = {};
    for (const user of result) {
        if (user.messages) {
            user.messages =
                typeof user.messages == 'string'
                    ? JSON.parse(user.messages)
                    : user.messages;
        }
        if (user.lastMessage) {
            user.lastMessage =
                typeof user.lastMessage == 'string'
                    ? JSON.parse(user.lastMessage)
                    : user.lastMessage;
        }
        formatMessages[user.userId] = user;
    }

    return formatMessages;
};

// Utils
export const checkUserVerified = async (user: IUser) => {
    let emailVerified = false;
    let phoneNumberVerified = false;

    if (user.email) {
        emailVerified = await checkUserVerifiedRepo(user.email);
    }

    if (user.phoneNumber) {
        phoneNumberVerified = await checkUserVerifiedRepo(user.phoneNumber);
    }

    return emailVerified || phoneNumberVerified;
};
