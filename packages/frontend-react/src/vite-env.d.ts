/* eslint-disable @typescript-eslint/no-explicit-any */
/// <reference types="vite/client" />

interface ImportMetaEnv extends Readonly<Record<string, string>> {
    readonly VITE_APP_NAME: string;
    readonly VITE_ENCRYPTION: string;
    readonly VITE_SOCKET_ENCRYPTION: string;
    readonly VITE_IP: string;
    readonly VITE_API_PORT: string;
    readonly VITE_API_PATH: string;
    readonly VITE_SOCKET_PORT: string;
    readonly VITE_CDN_DOMAIN: string;
    readonly VITE_FCM_SERVER_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

//
declare module 'virtual:svg-icons';

declare type ILargeRecord = any;
declare type ITimer = any;

//
interface Window {
    skipWaiting: () => void;
    clients: {
        claim: () => void;
        matchAll: (arg0: { type: string }) => Promise<any>;
        openWindow: (arg0: string) => any;
    };
    encryptionKey: string;
    signedIn: boolean;
    logout: () => void;
    showToast: (toast: {
        type: 'info' | 'error' | 'warning' | 'success';
        message: string;
    }) => void;
}

interface Event {
    target: EventTarget;
    waitUntil: (args: any) => void;
    respondWith: (args: any) => void;
    request: any;
}

interface IUser {
    userId: string;
    name: string;
    email: string;
    phoneNumber: string;
    dob: string;
    profileURL: string;
    role: string;
    signedIn: boolean;
    loading: boolean;
    currency: string;
    idVerified: string;
    updateUser: () => void;
}

type IDocType =
    | 'photoID'
    | 'videoID'
    | 'passport'
    | 'drivingLicense'
    | 'nationalID'
    | 'bankStatement'
    | 'mortgage'
    | 'offerIssue'
    | 'other';
