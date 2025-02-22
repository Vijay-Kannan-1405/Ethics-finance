import express from 'express';

//
import { validator } from '../handler/validator';
import { tokenChecker } from '../handler/tokenVerification';
import { adminChecker } from '../handler/userRoleCheck';
import {
    createMortgageController,
    deleteDocController,
    deleteUserController,
    getDashboardController,
    getMortgageDetailController,
    getMortgageListController,
    getUserDetailController,
    getUserListController,
    updateDocStatusController,
    updateDocumentController,
    updateHandlerController,
    updateProgressController,
    updateRoleController,
    updateServiceController,
    updateUserController,
} from '../../src/controller/management';
import {
    docIdValidation,
    docStatusValidation,
    documentValidation,
    clientIdValidation,
    updateUserValidation,
    mortgageIdValidation,
    handlerValidation,
    createMortgageValidation,
    roleValidation,
    updateServiceValidation,
    progressValidation,
} from '../../src/validations/management';

//
const router = express.Router();

router.route('/users').get(tokenChecker, adminChecker, getUserListController);

router
    .route('/user/detail')
    .post(
        tokenChecker,
        adminChecker,
        validator(clientIdValidation),
        getUserDetailController
    );

router
    .route('/update-user')
    .put(
        tokenChecker,
        adminChecker,
        validator(updateUserValidation),
        updateUserController
    );

router
    .route('/service-update')
    .put(
        tokenChecker,
        validator(updateServiceValidation),
        updateServiceController
    );

router
    .route('/delete-user')
    .delete(tokenChecker, adminChecker, deleteUserController);

//
router
    .route('/update-document')
    .post(
        tokenChecker,
        adminChecker,
        validator(documentValidation),
        updateDocumentController
    );

router
    .route('/update-document-status')
    .post(
        tokenChecker,
        adminChecker,
        validator(docStatusValidation),
        updateDocStatusController
    );

router
    .route('/delete-document')
    .delete(
        tokenChecker,
        adminChecker,
        validator(docIdValidation),
        deleteDocController
    );

router
    .route('/update-handler')
    .post(
        tokenChecker,
        adminChecker,
        validator(handlerValidation),
        updateHandlerController
    );

router
    .route('/update-role')
    .post(
        tokenChecker,
        adminChecker,
        validator(roleValidation),
        updateRoleController
    );

router
    .route('/update-progress')
    .post(
        tokenChecker,
        adminChecker,
        validator(progressValidation),
        updateProgressController
    );

// Mortgage
router
    .route('/create-mortgage')
    .post(
        tokenChecker,
        adminChecker,
        validator(createMortgageValidation),
        createMortgageController
    );

router
    .route('/mortgages')
    .post(
        tokenChecker,
        adminChecker,
        validator(clientIdValidation),
        getMortgageListController
    );

router
    .route('/mortgage-detail')
    .post(
        tokenChecker,
        adminChecker,
        validator(mortgageIdValidation),
        getMortgageDetailController
    );

router
    .route('/dashboard-stats')
    .get(tokenChecker, adminChecker, getDashboardController);

export default router;
