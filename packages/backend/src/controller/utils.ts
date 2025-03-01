import {
    getAvailableNotificationService,
    // uploadFileService,
} from '../../src/services/utils';
import { IError, IMiddleWare } from '../../src/handler/middleware';
import messages from '../../src/utils/messages';

//
export const uploadFileController: IMiddleWare = async (req, res, next) => {
    try {
        // const result = await uploadFileService({ file: req.file });
        res.status(200).json({
            message: messages.responses.success,
            // data: result,
            data: `${process.env.ASSET_URL}${req.file?.filename}`,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const getAvailableNotificationController: IMiddleWare = async (
    req,
    res,
    next
) => {
    try {
        const data = req.body;
        const result = await getAvailableNotificationService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};
