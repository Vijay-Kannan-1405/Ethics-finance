import { IService } from '../handler/middleware';
import { createError } from '../handler/error';
import {
    createMortgageRepo,
    deleteDocRepo,
    deleteUserRepo,
    getAvailableDocRepo,
    getDashboardRepo,
    getMortgageDetailRepo,
    getMortgageListRepo,
    getUserDetailRepo,
    getUserListRepo,
    updateDocStatusRepo,
    updateDocumentRepo,
    updateHandlerRepo,
    updateMortgageRepo,
    updateProgressRepo,
    updateRoleRepo,
    updateUserRepo,
} from '../repository/management';
import {
    createAddressRepo,
    createUserBulkServiceRepo,
    getLocalUserByIdRepo,
} from '../../src/repository/user';
import { generateId } from '../../src/utils';

//
import messages from '../utils/messages';
import { addNotificationService } from './utils';
import { getReceiversRepo } from '../../src/repository/utils';

//
export const getUserListService: IService<string> = async (data) => {
    const result = await getUserListRepo({
        userId: data.handlerId || data.userId,
        role: data.role,
        filter: data.filter,
        status: data.status,
        progress: data.progress,
    });

    return result;
};

export const getUserDetailService: IService<string> = async (data) => {
    const result = await getUserDetailRepo(data.clientId);

    if (!result) throw createError(400, messages.responses.userNotFound);

    return result;
};

export const updateUserService: IService<string> = async (data) => {
    const result = await updateUserRepo(data.clientId, {
        name: data.name,
        dob: data.dob,
        status: data.status,
        role: data.role,
    });

    if (!result) throw createError(400, messages.responses.userUpdateFailed);

    return messages.responses.userUpdated;
};

export const updateServicesService: IService<string> = async (data) => {
    const services: string[][] = [];
    if (data.gasExp) services.push([data.clientId, 'Gas', data.gasExp]);
    if (data.buildingInsuranceExp)
        services.push([
            data.clientId,
            'Building Insurance',
            data.buildingInsuranceExp,
        ]);
    if (data.eCertificateExp)
        services.push([data.clientId, 'E certificate', data.eCertificateExp]);
    if (data.epcExp) services.push([data.clientId, 'EPC', data.epcExp]);

    const result = await createUserBulkServiceRepo(services);

    if (!result) throw createError(400, messages.responses.serviceUpdateFailed);

    return messages.responses.serviceUpdated;
};

export const deleteUserService: IService<string> = async (data) => {
    const result = await deleteUserRepo(data.clientId);

    if (!result) throw createError(400, messages.responses.userDeleteFailed);

    return messages.responses.userDeleted;
};

export const updateDocumentService: IService<string> = async (data) => {
    const docId = data.docId || `DOC-${generateId()}`;

    const result = await updateDocumentRepo(data.clientId, {
        docId,
        uploadedBy: data.userId,
        docType: data.docType,
        url: data.url,
        mortgageId: data.mortgageId,
    });

    if (data.mortgageId && data.renewalDate && data.issuedDate) {
        await updateMortgageRepo({
            mortgageId: data.mortgageId,
            renewalDate: data.renewalDate,
            issuedDate: data.issuedDate,
        });
    }

    if (!result) throw createError(400, messages.responses.userDocUpdateFailed);

    // Admin notifications
    // const isAvailable = await getAvailableDocRepo(data.clientId);

    // if (isAvailable) {
    const uploadedUser = await getLocalUserByIdRepo(data.userId);
    const client = await getLocalUserByIdRepo(data.clientId);
    const receivers = await getReceiversRepo({ admin: true });
    await addNotificationService({
        senderId: data.userId,
        receiverId: JSON.stringify(receivers),
        type: 'newDocumentVerification',
        message: `Document uploaded for ${client.name} by ${uploadedUser.name} for approval`,
        relatedId: data.clientId,
    });
    // }

    return messages.responses.userDocUpdated;
};

export const updateDocStatusService: IService<string> = async (data) => {
    const result = await updateDocStatusRepo(data.docId, data.status);

    if (!result) throw createError(400, messages.responses.userDocStatusFailed);

    return messages.responses.userDocStatusUpdated;
};

export const deleteDocService: IService<string> = async (data) => {
    const result = await deleteDocRepo(data.docId);

    if (!result) throw createError(400, messages.responses.userDocDeleteFailed);

    return messages.responses.userDocDeleted;
};

export const updateHandlerService: IService<string> = async (data) => {
    const result = await updateHandlerRepo({
        clientIDs: data.clientIDs,
        handlerId: data.handlerId,
    });

    if (!result) throw createError(400, messages.responses.handlerUpdateFailed);

    return messages.responses.handlerUpdated;
};

export const updateRoleService: IService<string> = async (data) => {
    const result = await updateRoleRepo({
        clientIDs: data.clientIDs,
        role: data.role,
    });

    if (!result) throw createError(400, messages.responses.handlerUpdateFailed);

    return messages.responses.handlerUpdated;
};

export const updateProgressService: IService<string> = async (data) => {
    const result = await updateProgressRepo({
        clientIDs: data.clientIDs,
        progress: data.progress,
    });

    if (!result) throw createError(400, messages.responses.handlerUpdateFailed);

    return messages.responses.handlerUpdated;
};

// Mortgages
export const createMortgageService: IService<string> = async (data) => {
    const addressId = `ADD-${generateId()}`;
    const mortgageId = `MORT-${generateId()}`;
    await createAddressRepo({
        addressId,
        userId: mortgageId,
        doorNo: data.doorNo,
        street: data.street,
        city: data.city,
        state: data.state,
        country: data.country,
        zipCode: data.zipCode,
        latitude: data.latitude,
        longitude: data.longitude,
    });

    const result = await createMortgageRepo({ ...data, mortgageId, addressId });

    if (!result)
        throw createError(400, messages.responses.mortgageCreateFailed);

    return messages.responses.mortgageCreated;
};

export const getMortgageListService: IService<string> = async (data) => {
    const result = await getMortgageListRepo({
        userId: data.clientId,
        filter: data.filter,
    });

    return result;
};

export const getMortgageDetailService: IService<string> = async (data) => {
    const result = await getMortgageDetailRepo({ mortgageId: data.mortgageId });

    if (!result) throw createError(404, messages.responses.mortgageNotFound);

    return result;
};

export const getDashboardService: IService<any> = async (data) => {
    const result = await getDashboardRepo({
        userId: data.userId,
    });

    return result;
};
