import express from 'express';
import {
    changePasswordController,
    createUserController,
    forgotPasswordController,
    loginController,
    userController,
    requestVerifyController,
    logoutController,
    verifyEmailController,
    verifyPhoneController,
    updateUserController,
    updatePasswordController,
    createAddressController,
    addressListController,
    updateAddressController,
    deleteAddressController,
    updateDocumentController,
    checkSourceController,
    verifyOTPController,
    getMessagesController,
} from '../../src/controller/user';
import {
    headerTokenChecker,
    tokenChecker,
} from '../../src/handler/tokenVerification';
import { validator } from '../../src/handler/validator';
import {
    addressIdValidation,
    addressValidation,
    checkSourceValidation,
    createAddressValidation,
    createUserValidation,
    documentValidation,
    emailValidation,
    loginValidation,
    OTPVerifyValidation,
    passwordValidation,
    phoneVerificationValidation,
    requestVerificationValidation,
    updatePasswordValidation,
    updateUserValidation,
} from '../../src/validations/user';

//
const router = express.Router();
const optional = true;

//
router
    .route('/check-source')
    .post(validator(checkSourceValidation), checkSourceController);

// Create user API
router.route('/create').post(
    (req, res, next) => {
        tokenChecker(req, res, next, optional);
    },
    validator(createUserValidation),
    createUserController
);

// User login API
router.route('/login').post(validator(loginValidation), loginController);

// Get user profile API
router.route('/profile').get(tokenChecker, userController);

// Request email verification mail
router
    .route('/request-verification')
    .post(validator(requestVerificationValidation), requestVerifyController);

// Email and Phone verification API
router
    .route('/verify-otp')
    .post(validator(OTPVerifyValidation), verifyOTPController);

router.route('/verify-email').get(headerTokenChecker, verifyEmailController);

router
    .route('/verify-phone')
    .post(validator(phoneVerificationValidation), verifyPhoneController);

// Generate reset password link API
router
    .route('/request-reset-password')
    .post(validator(emailValidation), forgotPasswordController);

// Change password API
router
    .route('/change-password')
    .post(
        headerTokenChecker,
        validator(passwordValidation),
        changePasswordController
    );

router
    .route('/update-password')
    .put(
        tokenChecker,
        validator(updatePasswordValidation),
        updatePasswordController
    );

// Logout user
router.route('/logout').post(tokenChecker, logoutController);

// Update profile
router
    .route('/update')
    .put(tokenChecker, validator(updateUserValidation), updateUserController);

/** ADDRESS CRUD **/
router.route('/address/add').post(
    (req, res, next) => {
        tokenChecker(req, res, next, optional);
    },
    validator(createAddressValidation),
    createAddressController
);

router.route('/address/list').get((req, res, next) => {
    tokenChecker(req, res, next, optional);
}, addressListController);

router.route('/address/update').put(
    (req, res, next) => {
        tokenChecker(req, res, next, optional);
    },
    validator(addressValidation),
    updateAddressController
);

router
    .route('/address/delete')
    .delete(
        tokenChecker,
        validator(addressIdValidation),
        deleteAddressController
    );

router
    .route('/document/update')
    .post(
        tokenChecker,
        validator(documentValidation),
        updateDocumentController
    );

router.route('/get-messages').get(tokenChecker, getMessagesController);

export default router;
