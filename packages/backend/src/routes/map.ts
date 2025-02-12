import express from 'express';

//
import { validator } from '../../src/handler/validator';
import {
    findPlacesController,
    placeDetailController,
} from '../../src/controller/map';
import {
    placeIdValidation,
    placeInputValidation,
} from '../../src/validations/user';

//
const router = express.Router();

router
    .route('/find-places')
    .post(validator(placeInputValidation), findPlacesController);

router
    .route('/get-place')
    .post(validator(placeIdValidation), placeDetailController);

export default router;
