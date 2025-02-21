const baseURL = import.meta.env.BASE_URL;

export const routes = {
    root: baseURL,
    signIn: `${baseURL}sign-in`,
    signUp: `${baseURL}sign-up`,
    forgotPassword: `${baseURL}forgot-password`,
    resetPassword: `${baseURL}reset-password`,
    verify: `${baseURL}verify`,
    home: `${baseURL}home`,
    residential: `${baseURL}residential`,
    producttransfer: `${baseURL}producttransfer`,
    commercial: `${baseURL}commercial`,
    protections: `${baseURL}protections`,
    contact: `${baseURL}contact`,
    privacypolicy: `${baseURL}privacypolicy`,
    termsandconditions: `${baseURL}termsandconditions`,
};
