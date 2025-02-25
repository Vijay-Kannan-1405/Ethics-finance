import { IService } from '../../src/handler/middleware';
import { createError } from '../../src/handler/error';
import { addNotificationRepo } from '../../src/repository/utils';
import { generateId } from '../../src/utils';

//
import messages from '../utils/messages';

//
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
