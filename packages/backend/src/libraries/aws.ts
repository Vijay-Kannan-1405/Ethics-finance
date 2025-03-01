import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import {
    SNSClient,
    PublishCommand,
    CreatePlatformEndpointCommand,
} from '@aws-sdk/client-sns';

//
import { logErrorToFile } from '../../src/handler/logger';
import { IError } from '../../src/handler/middleware';

// AWS configuration from environment variables
const region = process.env.AWS_REGION!;
const accessKeyId = process.env.AWS_ACCESS_KEY!;
const secretAccessKey = process.env.AWS_SECRET_KEY!;
const bucketName = process.env.AWS_BUCKET_NAME!;
const platformApplicationArn = process.env.AWS_PLATFORM_ARN!;

// Reused SNS client instance
const snsClient = new SNSClient({
    region,
    credentials: {
        accessKeyId,
        secretAccessKey,
    },
});

// Reused S3 client instance
const s3Client = new S3Client({
    region,
    credentials: {
        accessKeyId,
        secretAccessKey,
    },
});

/**
 * Sends an OTP via SMS using AWS SNS
 * @param PhoneNumber - The recipient's phone number (e.g., "+12345678901")
 * @param otp - The one-time password to send
 * @returns The SNS PublishCommand response (includes MessageId)
 * @throws Error if the SMS fails to send
 */
export const sendOTP = async (PhoneNumber: string, otp: string) => {
    try {
        const params = {
            Message: `Your OTP code is: ${otp}`,
            PhoneNumber, // Ensure format is correct (e.g., "+1" prefix)
            MessageAttributes: {
                'AWS.SNS.SMS.SenderID': {
                    DataType: 'String',
                    StringValue: 'OTPService', // Custom sender ID (max 11 chars)
                },
            },
        };

        const command = new PublishCommand(params);
        const response = await snsClient.send(command);

        return response;
    } catch (e) {
        const error = e as IError;
        logErrorToFile(error);
        throw new Error(`Failed to send OTP: ${error.message}`);
    }
};

/**
 * Sends a push notification to a device using AWS SNS
 * @param deviceToken - The device token from FCM (Android) or APNs (iOS)
 * @param message - The message to send in the push notification
 * @returns The SNS PublishCommand response (includes MessageId)
 * @throws Error if the push notification fails
 */
export const sendPushNotification = async (
    deviceToken: string,
    message: string
) => {
    try {
        console.log('Device Token:', deviceToken);
        const endpointResponse = await snsClient.send(
            new CreatePlatformEndpointCommand({
                PlatformApplicationArn: platformApplicationArn,
                Token: deviceToken,
            })
        );
        const endpointArn = endpointResponse.EndpointArn;
        console.log('Endpoint ARN:', endpointArn);

        if (!endpointArn) {
            throw new Error('Failed to create or retrieve endpoint ARN');
        }

        const pushPayload = {
            GCM: JSON.stringify({
                notification: {
                    title: 'SNS Test',
                    body: message,
                },
            }),
        };

        const params = {
            TargetArn: endpointArn,
            Message: JSON.stringify(pushPayload),
            MessageStructure: 'json',
        };

        console.log('Payload:', params);
        const command = new PublishCommand(params);
        const response = await snsClient.send(command);
        console.log('SNS Response:', response);
        return response;
    } catch (e) {
        const error = e as IError;
        logErrorToFile(error);
        throw new Error(`Failed to send push notification: ${error.message}`);
    }
};

/**
 * Uploads a file to AWS S3 and returns its public URL
 * @param file - File object with buffer, originalname, and mimetype
 * @returns The public URL of the uploaded file
 * @throws Error if the upload fails
 */
export const uploadFileToS3 = async (file: {
    buffer: Buffer;
    originalname: string;
    mimetype: string;
}) => {
    try {
        const keyName = `documents/${Date.now()}_${file.originalname}`;

        const command = new PutObjectCommand({
            Bucket: bucketName,
            Key: keyName,
            Body: file.buffer,
            ContentType: file.mimetype,
            ACL: 'public-read',
        });

        await s3Client.send(command);

        return `https://${bucketName}.s3.${region}.amazonaws.com/${keyName}`;
    } catch (error) {
        const err = error as IError;
        logErrorToFile(err);
        throw new Error(`Failed to upload file to S3: ${err.message}`);
    }
};
