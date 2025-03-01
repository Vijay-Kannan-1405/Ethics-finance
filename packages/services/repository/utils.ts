export const encrypt = async (data: ILargeRecord, key?: string) => {
    const publicKeyBase64 = key || localStorage.getItem('publicKey');
    if (publicKeyBase64) {
        const binaryString = atob(publicKeyBase64);
        const binaryData = Uint8Array.from(binaryString, (char) =>
            char.charCodeAt(0)
        );
        const publicKey = await window.crypto.subtle.importKey(
            'spki',
            binaryData,
            { name: 'RSA-OAEP', hash: 'SHA-256' },
            false,
            ['encrypt']
        );

        const symmetricKey = await window.crypto.subtle.generateKey(
            { name: 'AES-GCM', length: 256 },
            true,
            ['encrypt', 'decrypt']
        );

        const symmetricKeyRaw = await window.crypto.subtle.exportKey(
            'raw',
            symmetricKey
        );

        const encryptedSymmetricKey = await window.crypto.subtle.encrypt(
            { name: 'RSA-OAEP' },
            publicKey,
            symmetricKeyRaw
        );

        const encoder = new TextEncoder();
        const encodedData = encoder.encode(JSON.stringify(data));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encryptedData = await window.crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            symmetricKey,
            encodedData
        );

        const encryptedSymmetricKeyBase64 = btoa(
            String.fromCharCode(...new Uint8Array(encryptedSymmetricKey))
        );
        const encryptedDataBase64 = btoa(
            String.fromCharCode(...new Uint8Array(encryptedData))
        );
        const ivBase64 = btoa(String.fromCharCode(...iv));

        return {
            encryptedSymmetricKey: encryptedSymmetricKeyBase64,
            encryptedData: encryptedDataBase64,
            iv: ivBase64,
        };
    }
    return data;
};

export const calculateFileChecksum = (file: File) => {
    const fileReader = new FileReader();

    return new Promise((resolve, reject) => {
        fileReader.onload = async (event) => {
            try {
                const fileArrayBuffer = event.target!.result as ArrayBuffer;

                const hashBuffer = await crypto.subtle.digest(
                    'SHA-256',
                    fileArrayBuffer
                );

                const hashArray = Array.from(new Uint8Array(hashBuffer));
                const hashHex = hashArray
                    .map((byte) => byte.toString(16).padStart(2, '0'))
                    .join('');

                resolve(hashHex);
            } catch (error) {
                reject('Error calculating checksum: ' + error);
            }
        };

        fileReader.readAsArrayBuffer(file);
    });
};

export const byteFormat = (bytes: number, decimals: number) => {
    if (!+bytes) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

export const formatAcceptTypes = (accept: string): string => {
    const mimeMap: { [key: string]: string } = {
        'image/jpeg': 'JPEG',
        'image/png': 'PNG',
        'image/gif': 'GIF',
        'application/pdf': 'PDF',
    };
    return accept
        .split(',')
        .map(
            (mime) => mimeMap[mime] || mime.split('/')[1]?.toUpperCase() || mime
        )
        .join(', ');
};

export const generateKey = () => {
    return Math.random().toString(36).substring(2, 12);
};

export const conversationIdGenerator = (ids: string[]) => {
    return btoa(
        ids
            .join('')
            .replaceAll('-', '')
            .split('')
            .sort((a, b) => a.localeCompare(b))
            .join('')
    );
};

export const encryptForBoth = async (
    data: ILargeRecord,
    senderPublicKeyBase64: string,
    receiverPublicKeyBase64: string
) => {
    const senderPublicKey = await window.crypto.subtle.importKey(
        'spki',
        Uint8Array.from(atob(senderPublicKeyBase64), (char) =>
            char.charCodeAt(0)
        ),
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['encrypt']
    );

    const receiverPublicKey = await window.crypto.subtle.importKey(
        'spki',
        Uint8Array.from(atob(receiverPublicKeyBase64), (char) =>
            char.charCodeAt(0)
        ),
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['encrypt']
    );

    const symmetricKey = await window.crypto.subtle.generateKey(
        { name: 'AES-GCM', length: 256 },
        true,
        ['encrypt', 'decrypt']
    );

    const symmetricKeyRaw = await window.crypto.subtle.exportKey(
        'raw',
        symmetricKey
    );

    const encryptedSenderSymmetricKey = await window.crypto.subtle.encrypt(
        { name: 'RSA-OAEP' },
        senderPublicKey,
        symmetricKeyRaw
    );

    const encryptedReceiverSymmetricKey = await window.crypto.subtle.encrypt(
        { name: 'RSA-OAEP' },
        receiverPublicKey,
        symmetricKeyRaw
    );

    const encoder = new TextEncoder();
    const encodedData = encoder.encode(JSON.stringify(data));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encryptedData = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        symmetricKey,
        encodedData
    );

    const senderSymmetricKeyBase64 = btoa(
        String.fromCharCode(...new Uint8Array(encryptedSenderSymmetricKey))
    );
    const receiverSymmetricKeyBase64 = btoa(
        String.fromCharCode(...new Uint8Array(encryptedReceiverSymmetricKey))
    );
    const encryptedDataBase64 = btoa(
        String.fromCharCode(...new Uint8Array(encryptedData))
    );
    const ivBase64 = btoa(String.fromCharCode(...iv));

    return {
        senderSymmetricKey: senderSymmetricKeyBase64,
        receiverSymmetricKey: receiverSymmetricKeyBase64,
        encryptedData: encryptedDataBase64,
        iv: ivBase64,
    };
};

export const encryptMessage = async (
    key: string,
    {
        senderId,
        receiverId,
        message,
        files,
    }: {
        senderId: string;
        receiverId: string;
        message: string;
        files: string[];
    }
) => {
    const conversationId = conversationIdGenerator([senderId, receiverId]);
    const _message = {
        message,
        files,
    };
    const securedMessage = await encryptForBoth(
        _message,
        localStorage.getItem('publicKey')!,
        key
    );

    const payload = {
        conversationId,
        senderId,
        receiverId,
        createdAt: Date.now().toString(),
        isRead: 0,
        symmetricKey: securedMessage.senderSymmetricKey,
        ...securedMessage,
        ..._message,
    };

    const encryptedData = await encrypt(payload, key);
    const encryptedPayload = {
        ...encryptedData,
        receiverId,
    };

    return { payload, encryptedPayload };
};

export const decryptData = async (
    encryptedSymmetricKey: string,
    encryptedData: string,
    iv: string
) => {
    try {
        const privateKeyBase64 = localStorage.getItem('privateKey')!;
        if (privateKeyBase64) {
            const binaryString = atob(privateKeyBase64);
            const binaryData = Uint8Array.from(binaryString, (char) =>
                char.charCodeAt(0)
            );
            const privateKey = await window.crypto.subtle.importKey(
                'pkcs8',
                binaryData,
                { name: 'RSA-OAEP', hash: 'SHA-256' },
                false,
                ['decrypt']
            );
            const symmetricKeyRaw = await crypto.subtle.decrypt(
                { name: 'RSA-OAEP' },
                privateKey,
                Uint8Array.from(atob(encryptedSymmetricKey), (c) =>
                    c.charCodeAt(0)
                )
            );
            const symmetricKey = await crypto.subtle.importKey(
                'raw',
                symmetricKeyRaw,
                { name: 'AES-GCM' },
                false,
                ['decrypt']
            );
            const decryptedData = await crypto.subtle.decrypt(
                {
                    name: 'AES-GCM',
                    iv: Uint8Array.from(atob(iv), (c) => c.charCodeAt(0)),
                },
                symmetricKey,
                Uint8Array.from(atob(encryptedData), (c) => c.charCodeAt(0))
            );

            return JSON.parse(new TextDecoder().decode(decryptedData));
        }
        return {};
    } catch {
        return {};
    }
};

export const getFriendlyTimestamp = (createdAt: string) => {
    const messageDate = new Date(createdAt);
    const now = new Date();
    const diffMs = now.getTime() - messageDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    // Options for time formatting
    const timeOptions: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    };

    // Today
    if (diffDays === 0) {
        return `Today at ${messageDate.toLocaleString('en-US', timeOptions)}`;
    }

    // Yesterday
    if (diffDays === 1) {
        return `Yesterday at ${messageDate.toLocaleString('en-US', timeOptions)}`;
    }

    // Within the last week (show day of the week)
    if (diffDays < 7) {
        const dayOptions: Intl.DateTimeFormatOptions = {
            weekday: 'long', // e.g., "Monday"
        };
        return `${messageDate.toLocaleString('en-US', dayOptions)} at ${messageDate.toLocaleString('en-US', timeOptions)}`;
    }

    // Older than a week (show full date)
    const dateOptions: Intl.DateTimeFormatOptions = {
        month: 'short', // e.g., "Feb"
        day: 'numeric', // e.g., "20"
        year: 'numeric', // e.g., "2025"
    };
    return `${messageDate.toLocaleString('en-US', dateOptions)} at ${messageDate.toLocaleString('en-US', timeOptions)}`;
};

export const formatLabel = (label: string): string => {
    if (!label) return '';
    // Replace camelCase or snake_case with spaces and capitalize words
    return label
        .replace(/([A-Z])/g, ' $1') // Add space before uppercase letters
        .replace(/_/g, ' ') // Replace underscores with spaces
        .split(' ')
        .map(
            (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(' ')
        .trim();
};

export const getMinDob = (): string => {
    const today = new Date();
    const minDob = new Date(today.setFullYear(today.getFullYear() - 18));
    return minDob.toISOString().slice(0, 10); // Returns YYYY-MM-DD
};

export const urlBase64ToUint8Array = (base64String: string) => {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding)
        .replace(/-/g, '+')
        .replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
};

export const getDeviceToken = async () => {
    try {
        // Clear existing registrations
        // const registrations = await navigator.serviceWorker.getRegistrations();
        // for (const reg of registrations) {
        //     await reg.unregister();
        //     console.log('Unregistered old service worker');
        // }

        const registration = await navigator.serviceWorker.register(
            '/sw-notification.js'
        );
        console.log('Service Worker registered:', registration);

        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
            console.log('Notification permission denied');
            return null;
        }

        const applicationServerKey = urlBase64ToUint8Array(
            import.meta.env.VITE_FCM_SERVER_KEY
        );
        const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey,
        });

        const deviceToken = subscription.endpoint;
        console.log('New Device Token:', deviceToken);

        return deviceToken;
    } catch (error) {
        console.error('Error generating device token:', error);
        return null;
    }
};
