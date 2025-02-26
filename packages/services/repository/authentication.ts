import { Request, updatePublicKey } from '../libraries/api';
import { calculateFileChecksum, encrypt } from './utils';

//
export const login = (payload: { email: string; password: string }) =>
    Request(
        {
            method: 'post',
            url: `v1/user/login`,
        },
        payload
    ).then(async (res) => {
        if (res.error) {
            window.showToast({
                type: 'error',
                message: res.message,
            });
        }
        updatePublicKey();
        return res;
    });

export const checkSource = (payload: {
    email?: string;
    phoneNumber?: string;
}) =>
    Request(
        {
            method: 'post',
            url: `v1/user/check-source`,
        },
        payload
    ).then((res) => (res?.error ? res?.message : ''));

export const verifySourceOTP = (payload: { source: string; otp: string }) =>
    Request(
        {
            method: 'post',
            url: `v1/user/verify-otp`,
        },
        payload
    ).then((res) => (res?.error ? res?.message : ''));

export const register = (payload: {
    firstName: string;
    lastName: string;
    dob: string;
    email: string;
    phoneNumber: string;
    emailOTP: string;
    phoneOTP: string;
    doorNo: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    gasExp: string;
    buildingInsuranceExp: string;
    eCertificateExp: string;
    epcExp: string;
    latitude: string;
    longitude: string;
}) =>
    Request(
        {
            method: 'post',
            url: `v1/user/create`,
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const requestResetPassword = (email: string) =>
    Request(
        {
            method: 'post',
            url: `v1/user/request-reset-password`,
        },
        { email }
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const changePassword = (password: string, token: string) =>
    Request(
        {
            method: 'post',
            url: `v1/user/change-password`,
        },
        { password },
        {
            Authorization: `Bearer ${token}`,
        }
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const requestVerification = (payload: {
    email?: string;
    phoneNumber?: string;
}) =>
    Request(
        {
            method: 'post',
            url: `v1/user/request-verification`,
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const verifyEmailAccount = (token: string) =>
    Request(
        { method: 'get', url: `v1/user/verify-email` },
        {},
        {
            Authorization: `Bearer ${token}`,
        }
    );

export const getUserDetail = () =>
    Request({ method: 'get', url: `v1/user/profile` }).then((res) =>
        res.error ? res : res?.data?.user
    );

export const updateUser = (payload: {
    name: string;
    dob: string;
    profileURL: string;
}) =>
    Request(
        {
            method: 'put',
            url: 'v1/user/update',
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const updateAddress = (payload: {
    addressId: string;
    doorNo: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    latitude: number;
    longitude: number;
}) =>
    Request(
        {
            method: 'put',
            url: 'v1/user/address/update',
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const updatePassword = (payload: {
    currentPassword: string;
    password: string;
}) =>
    Request(
        {
            method: 'put',
            url: 'v1/user/update-password',
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const logout = (all = false) =>
    Request({ method: 'post', url: `v1/user/logout` }, { all }).then((res) => {
        window.logout();
        return res.error ? res : res?.data?.user;
    });

export const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file, file.name);

    const checkSum = await calculateFileChecksum(file);
    const payload = {
        checkSum,
    };
    const encryptedData = await encrypt(payload);
    for (const [key, value] of Object.entries(encryptedData)) {
        formData.append(key, value as string);
    }

    return await Request(
        {
            method: 'post',
            url: 'v1/utils/file-upload',
        },
        formData,
        {
            'Content-Type': 'multipart/form-data',
        }
    ).then((res) => {
        if (res.error) {
            window.showToast({
                type: res.error ? 'error' : 'success',
                message: res.message,
            });
        }
        return res.data || '';
    });
};

export const getMessages = (): Promise<Record<string, IAllMessages>> =>
    Request({
        method: 'get',
        url: `v1/user/get-messages`,
    }).then((res) => res?.data || []);

export const getNotifications = (): Promise<INotification[]> =>
    Request({
        method: 'get',
        url: `v1/utils/get-notifications`,
    }).then((res) => res?.data || []);

export interface IAllMessages {
    conversationId: string;
    userId: string;
    name: string;
    email: string;
    publicKey: string;
    unreadCount: number;
    lastMessage: IMessage;
    status: string;
    messages: IMessage[];
}

export interface IMessage {
    conversationId: string;
    encryptedData: string;
    iv: string;
    symmetricKey: string;
    isRead: number;
    createdAt: string;
    senderId: string;
    receiverId: string;
    message?: string;
    files?: string[];
}

export interface INotification {
    notificationId: string;
    senderId: string;
    receiverId: string;
    type: string;
    message: string;
    relatedId: string;
    createdAt: string;
    senderName: string;
    isRead: string;
}
