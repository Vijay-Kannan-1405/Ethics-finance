//
import { IMiddleWare } from '../../src/handler/middleware';
import { createError } from '../../src/handler/error';
import { isAdmin } from '../../src/repository/management';

//
import messages from '../utils/messages';

//
export const adminChecker: IMiddleWare = async (req, res, next) => {
    const admin = await isAdmin(req.body.userId);

    if (!admin) return next(createError(401, messages.responses.unauthorized));

    next();
};
