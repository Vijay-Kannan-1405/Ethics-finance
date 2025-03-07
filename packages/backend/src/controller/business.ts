import {
    addChatResponseService,
    addContactService,
    addTransferService,
} from '../../src/services/business';
import type { IError, IMiddleWare } from '../handler/middleware';

//
// import messages from '../utils/messages';

//
export const addContactController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await addContactService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const addTransferController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await addTransferService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const addChatResponseController: IMiddleWare = async (
    req,
    res,
    next
) => {
    try {
        const data = req.body;
        const result = await addChatResponseService(data);

        res.status(200).json({
            message: result,
        });
    } catch (e) {
        next(e as IError);
    }
};
