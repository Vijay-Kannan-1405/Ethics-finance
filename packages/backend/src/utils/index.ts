export const generateId = () => {
    return Array.from({ length: 32 }, () =>
        Math.random().toString(36).charAt(2)
    ).join('');
};

export const generateSecretKey = () => {
    return Math.random().toString(36).substring(2, 12);
};

export const generatePassword = (
    length = 8,
    options = {
        includeUppercase: true,
        includeLowercase: true,
        includeNumbers: true,
        includeSpecialChars: true,
    }
) => {
    const {
        includeUppercase = true,
        includeLowercase = true,
        includeNumbers = true,
        includeSpecialChars = true,
    } = options;

    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let charPool = '';
    if (includeUppercase) charPool += uppercaseChars;
    if (includeLowercase) charPool += lowercaseChars;
    if (includeNumbers) charPool += numberChars;
    if (includeSpecialChars) charPool += specialChars;

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charPool.length);
        password += charPool[randomIndex];
    }

    return password;
};

export const decryptData = async (
    privateKey: CryptoKey,
    encryptedSymmetricKey: string,
    encryptedData: string,
    iv: string
) => {
    const symmetricKeyRaw = await crypto.subtle.decrypt(
        { name: 'RSA-OAEP' },
        privateKey,
        Uint8Array.from(Buffer.from(encryptedSymmetricKey, 'base64'))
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
            iv: Uint8Array.from(Buffer.from(iv, 'base64')),
        },
        symmetricKey,
        Uint8Array.from(Buffer.from(encryptedData, 'base64'))
    );

    return JSON.parse(new TextDecoder().decode(decryptedData));
};

export const parseIfString = (value: string) =>
    typeof value === 'string' ? JSON.parse(value) : value;
