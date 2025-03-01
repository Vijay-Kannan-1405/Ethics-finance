import express from 'express';

//
import { fileUpload } from '../../src/libraries/fileUpload';
import { decryptPayload, filePathScanner } from '../../src/handler/security';
import {
    getAvailableNotificationController,
    uploadFileController,
} from '../../src/controller/utils';
import { tokenChecker } from '../../src/handler/tokenVerification';
import { updateIsReadController } from '../../src/controller/user';

//
const router = express.Router();

//
router
    .route('/file-upload')
    .post(
        fileUpload,
        decryptPayload,
        tokenChecker,
        filePathScanner,
        uploadFileController
    );

router
    .route('/get-notifications')
    .get(tokenChecker, getAvailableNotificationController);

router.route('/update-read').post(tokenChecker, updateIsReadController);

export default router;
