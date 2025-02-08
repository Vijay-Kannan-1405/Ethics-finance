import { IService } from '../../src/handler/middleware';
import { createError } from '../../src/handler/error';

//
import messages from '../../src/utils/messages';
import { findPlaces, getPlaceDetail } from '../../src/utils/map';

//
export const findPlaceService: IService<any> = async ({ input }) => {
    const result = await findPlaces(input);
    return result;
};

export const getPlaceDetailService: IService<any> = async ({ placeId }) => {
    const result = await getPlaceDetail(placeId);

    if (!result) throw createError(404, messages.responses.notFound);

    return result;
};
