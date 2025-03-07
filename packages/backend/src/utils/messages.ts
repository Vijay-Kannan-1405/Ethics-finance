export default {
    responses: {
        failedToCreateUser: 'User creation failed. Please try again later.',
        userCreated: 'User has been successfully created.',
        userNotFound: 'User not found.',
        userEmailAlreadyExist: 'An account with this email already exists.',
        userPhoneAlreadyExist:
            'An account with this phone number already exists.',
        userUpdateFailed: 'Failed to update user details. Please try again.',
        userUpdated: 'User details updated successfully.',
        noPasswordAuth: 'Password authentication is not supported.',
        invalidCred: 'Invalid credentials. Please check and try again.',
        unverifiedUser: 'Your account has not been verified.',
        tokenNotFound: 'Authentication token is missing.',
        tokenExpired: 'Your session has expired. Please log in again.',
        unauthorized: 'You do not have permission to perform this action.',
        verified: 'Your account has been successfully verified.',
        passwordChanged: 'Password updated successfully.',
        passwordDoesNotMatch: 'Passwords do not match. Please try again.',
        passwordChangeFailed: 'Failed to update password. Please try again.',
        previousPasswordError:
            'New password cannot be the same as the old password.',
        success: 'Operation completed successfully.',
        failed: 'Operation failed. Please try again.',
        expired: 'The requested resource has expired.',
        notFound: 'The requested resource was not found.',
        mailFailed: 'Failed to send email. Please try again.',
        mailSent: 'Email has been sent successfully!',
        otpSent: 'OTP has been sent successfully!',
        otpFailed: 'Failed to send OTP. Please try again.',
        incorrectOTP: 'Incorrect OTP',
        otpVerificationFailed: 'OTP verification failed. Please try again.',
        keyExpired: 'KEY_EXPIRED',
        keyNotFound: 'Key not found',
        invalidRequest: 'The request is invalid.',
        accountSuspended: (time: number) =>
            `Your account has been suspended due to multiple invalid login attempts. Access will be restored in ${time} minutes.`,

        harmfulContent: `Input contains potentially harmful content`,
        harmfulFile: 'Harmful file detected',
        fileNotFound: 'File not found',

        createAddressFailed: 'Failed to create address. Please try again.',
        addressCreated: 'Address created successfully.',
        addressUpdateFailed: 'Address update failed. Please try again.',
        addressUpdated: 'Address updated successfully.',
        addressDeleteFailed: 'Failed to delete address. Please try again.',
        addressDeleted: 'Address deleted successfully.',
        maxAddressReached:
            'You have reached the maximum limit of saved addresses.',

        serviceUpdateFailed: 'Service update failed. Please try again.',
        serviceUpdated: 'Service updated successfully.',

        userRoleUpdated: 'User role updated successfully',
        userRoleUpdateFailed: 'User role update failed',
        userDeleteFailed: 'User deletion failed. Please try again.',
        userDeleted: 'User has been deleted successfully.',

        userDocUpdated: 'User document updated successfully',
        userDocUpdateFailed: 'User document update failed',
        userDocStatusUpdated: 'User document status updated successfully',
        userDocStatusFailed: 'User document status update failed',
        userDocDeleted: 'User document deleted successfully',
        userDocDeleteFailed: 'User document deletion failed',

        handlerUpdateFailed: 'User handler update failed',
        handlerUpdated: 'User handler updated',
        roleUpdateFailed: 'User role update failed',
        roleUpdated: 'User role updated',

        mortgageNotFound: 'Mortgage not found',
        mortgageCreated: 'Mortgage created successfully',
        mortgageCreateFailed: 'Mortgage creation failed',

        notificationFailed: 'Notification creation failed',
        notificationCreated: 'Notification created successfully',
        notificationUpdated: 'Notification updated successfully',
        notificationUpdateFailed: 'Notification update failed',

        contactCreated: 'Your message submitted successfully',
        contactFailed: 'Contact creation failed',

        transferCreated: 'Your transfer request submitted successfully',
        transferFailed: 'Transfer creation failed',

        chatSubmitted: 'Chat message submitted successfully',
        chatFailed: 'Chat message submission failed',
    },
};
