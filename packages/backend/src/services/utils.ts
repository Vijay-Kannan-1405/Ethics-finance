import { IService } from '../../src/handler/middleware';
import { createError } from '../../src/handler/error';
import {
    addBulkNotificationRepo,
    addNotificationRepo,
    getAvailableNotificationRepo,
    getExpiredServiceRepo,
    getReceiversRepo,
    updateIsReadRepo,
} from '../../src/repository/utils';
import { generateId } from '../../src/utils';

//
import messages from '../utils/messages';
import { uploadFileToS3 } from '../../src/libraries/aws';

//
export const uploadFileService: IService<string> = async (data) => {
    const result = await uploadFileToS3(data.file);

    return result;
};

export const getAvailableNotificationService: IService<string> = async (
    data
) => {
    const result = await getAvailableNotificationRepo(data.userId);

    return result;
};

export const addNotificationService: IService<string> = async (data) => {
    const notificationId = `NOT-${generateId()}`;

    const result = await addNotificationRepo({
        notificationId,
        senderId: data.senderId,
        receiverId: data.receiverId,
        type: data.type,
        message: data.message,
        relatedId: data.relatedId,
    });

    if (!result) throw createError(400, messages.responses.notificationFailed);

    return messages.responses.notificationCreated;
};

export const addServiceExpiryNotificationService: IService<
    string
> = async () => {
    const services = await getExpiredServiceRepo();
    const receivers = await getReceiversRepo({ admin: true });

    const values = services.map((service: any) => {
        const notificationId = `NOT-${generateId()}`;

        return [
            notificationId,
            service.userId,
            JSON.stringify(receivers),
            'serviceExpiry',
            `${service.name} ${service.serviceName} about to expiry in 3 days. EXpiry date is ${service.expiryAt}`,
            service.userId,
        ];
    });

    if (values.length) {
        const result = await addBulkNotificationRepo(values);

        if (!result)
            throw createError(400, messages.responses.notificationFailed);
    }

    return messages.responses.success;
};

export const updateIsReadService: IService<string> = async (data) => {
    const result = await updateIsReadRepo(data.notificationId);

    if (!result)
        throw createError(400, messages.responses.notificationUpdateFailed);

    return messages.responses.notificationUpdated;
};
