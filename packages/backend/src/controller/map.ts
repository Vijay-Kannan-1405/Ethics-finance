import {
    findPlaceService,
    getPlaceDetailService,
} from '../../src/services/map';
import { IError, IMiddleWare } from '../../src/handler/middleware';

//
import messages from '../../src/utils/messages';

//
export const findPlacesController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;

        const result = await findPlaceService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};

export const placeDetailController: IMiddleWare = async (req, res, next) => {
    try {
        const data = req.body;
        const result = await getPlaceDetailService(data);

        res.status(200).json({
            message: messages.responses.success,
            data: result,
        });
    } catch (e) {
        next(e as IError);
    }
};
