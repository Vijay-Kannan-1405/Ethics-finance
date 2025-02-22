import {
    createMortgageService,
    deleteDocService,
    deleteUserService,
    getDashboardService,
    getMortgageDetailService,
    getMortgageListService,
    getUserDetailService,
    getUserListService,
    updateDocStatusService,
    updateDocumentService,
    updateHandlerService,
    updateProgressService,
    updateRoleService,
    updateServicesService,
    updateUserService,
} from '../../src/services/management';
import type { IError, IMiddleWare } from '../handler/middleware';

//
import messages from '../utils/messages';

//
export const getUserListController: IMiddleWare = async (req, res, next) => {
    try {
        const data = { ...req.body, ...req.query };
        const result = await getUserListService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const getUserDetailController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await getUserDetailService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const updateUserController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;

        const result = await updateUserService(data);

        res.status(200).json({ message: result });
    } catch (e) {
        next(e as IError);
    }
};

export const updateServiceController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;

        const result = await updateServicesService(data);

        res.status(200).json({ message: result });
    } catch (e) {
        next(e as IError);
    }
};

export const deleteUserController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;

        const result = await deleteUserService(data);

        res.status(200).json({ message: result });
    } catch (e) {
        next(e as IError);
    }
};

export const updateDocumentController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await updateDocumentService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const updateDocStatusController: IMiddleWare = async (
    req,
    res,
    next
) => {
    try {
        const data = req.body;
        const result = await updateDocStatusService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const deleteDocController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await deleteDocService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const updateHandlerController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await updateHandlerService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const updateRoleController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await updateRoleService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const updateProgressController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await updateProgressService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

// Mortgages
export const createMortgageController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await createMortgageService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const getMortgageListController: IMiddleWare = async (
    req,
    res,
    next
) => {
    try {
        const data = { ...req.body, ...req.query };
        const result = await getMortgageListService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const getMortgageDetailController: IMiddleWare = async (
    req,
    res,
    next
) => {
    try {
        const data = req.body;
        const result = await getMortgageDetailService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const getDashboardController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await getDashboardService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};
