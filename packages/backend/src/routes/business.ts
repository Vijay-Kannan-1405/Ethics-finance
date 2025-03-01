import express from 'express';

//
import { validator } from '../handler/validator';
import {
    contactValidation,
    transferValidation,
} from '../../src/validations/business';
import {
    addContactController,
    addTransferController,
} from '../../src/controller/business';

//
const router = express.Router();

router
    .route('/contact')
    .post(validator(contactValidation), addContactController);

router
    .route('/transfer')
    .post(validator(transferValidation), addTransferController);

export default router;
