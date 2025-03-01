import fs from 'fs';

//
import { generateId } from '../../src/utils';
import { createError } from './error';
import { IError, IMiddleWare } from './middleware';
import { getKeysRepo } from '../../src/repository/security';

//
import messages from '../utils/messages';
import { logErrorToFile } from './logger';

//
(global as any).userKeys = {};

export const clientHandler: IMiddleWare = async (req, res, next) => {
    if (req.cookies.browserId) return next();

    const browserId = `BRWS-${generateId()}`;

    res.cookie('browserId', browserId, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        maxAge: +process.env.KEY_ROTATION_INTERVAL!,
    });

    next();
};

export const inputValidationMiddleware: IMiddleWare = (req, res, next) => {
    if (!['logger', 'error-logger'].includes(req.url)) {
        const keysToValidate = ['body', 'params', 'query'];

        for (const key of keysToValidate) {
            if (req[key as keyof typeof req]) {
                for (const [param, value] of Object.entries(
                    req[key as keyof typeof req]
                )) {
                    if (
                        typeof value === 'string' &&
                        !['password', 'newPassword', 'prompt'].includes(param)
                    ) {
                        const maliciousPattern =
                            /(<script.*?>.*?<\/script>|<.*?on\w+=".*?"|(?:\bSELECT\b|\bDROP\b|\bINSERT\b|\bDELETE\b|\bUPDATE\b).*?|\bUNION\b.*?\bSELECT\b|;--|<|>|\{|\}|[\\"']|\\x[0-9A-Fa-f]{2,}|\.\.|\/\*|\*\/)/gi;

                        if (maliciousPattern.test(value)) {
                            return next(
                                createError(
                                    400,
                                    messages.responses.harmfulContent
                                )
                            );
                        }
                    }
                }
            }
        }
    }
    next();
};

export const filePathScanner: IMiddleWare = async (req, res, next) => {
    const filePath = req.file?.path;
    let fileBuffer = req.file?.buffer as ArrayBuffer;

    if (!filePath && !fileBuffer)
        return next(createError(404, messages.responses.fileNotFound));

    if (filePath) {
        fileBuffer = await new Promise((resolve) => {
            fs.readFile(filePath, async (_, _fileBuffer) => {
                const arrayBuffer = _fileBuffer.buffer.slice(
                    _fileBuffer.byteOffset,
                    _fileBuffer.byteOffset + _fileBuffer.byteLength
                );
                resolve(arrayBuffer);
            });
        });
    }

    const hashBuffer = await crypto.subtle.digest('SHA-256', fileBuffer);

    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('');

    if (req.body.checkSum !== hashHex)
        return next(createError(400, messages.responses.harmfulFile));

    next();
};

export const getPrivateKey = async (clientId: string) => {
    if (!(global as any).userKeys[clientId]) {
        const { publicKey, privateKey, createdAt } =
            await getKeysRepo(clientId);
        (global as any).userKeys[clientId] = {
            publicKey: Uint8Array.from(Buffer.from(publicKey, 'base64')),
            privateKey: Uint8Array.from(Buffer.from(privateKey, 'base64')),
            createdAt: +createdAt,
        };
    }

    const privateKey = (global as any).userKeys[clientId]?.privateKey;

    if (!privateKey) return;

    const privateKeyObject = await crypto.subtle.importKey(
        'pkcs8',
        privateKey,
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['decrypt']
    );

    return privateKeyObject;
};

export const decryptPayload: IMiddleWare = async (req, _, next) => {
    try {
        if (
            req.method === 'GET' ||
            req.headers['content-type']?.includes('multipart/form-data')
        )
            return next();

        const clientId = req.cookies.clientId;
        const privateKey = await getPrivateKey(clientId);

        if (!clientId || !privateKey) {
            return next(createError(403, messages.responses.keyExpired));
        }

        const { encryptedSymmetricKey, encryptedData, iv } = req.body;

        if (!encryptedSymmetricKey || !encryptedData || !iv)
            return next(createError(403, messages.responses.keyExpired));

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

        req.body = JSON.parse(new TextDecoder().decode(decryptedData));
        next();
    } catch (e) {
        logErrorToFile(e as IError);
        next(createError(403, messages.responses.keyExpired));
    }
};
