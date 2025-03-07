import express from 'express';

//
import { validator } from '../handler/validator';
import {
    chatResponseValidation,
    contactValidation,
    transferValidation,
} from '../../src/validations/business';
import {
    addChatResponseController,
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

router
    .route('/submit-chat')
    .post(validator(chatResponseValidation), addChatResponseController);

export default router;
