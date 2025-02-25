const baseURL = import.meta.env.BASE_URL;

export const routes = {
    root: baseURL,
    signIn: `${baseURL}sign-in`,
    signUp: `${baseURL}sign-up`,
    forgotPassword: `${baseURL}forgot-password`,
    resetPassword: `${baseURL}reset-password`,
    verify: `${baseURL}verify`,
    registerComplete: `${baseURL}registration-complete`,
    user: `${baseURL}user`,
    app: `${baseURL}app`,
    dashboard: `${baseURL}app/dashboard`,
    clients: `${baseURL}app/clients`,
    messages: `${baseURL}app/messages`,
    introducer: `${baseURL}app/introducer`,
    caseWorker: `${baseURL}app/caseWorker`,
    settings: `${baseURL}app/settings`,
    userDetail: `${baseURL}app/user-detail`,
    userVerification: `${baseURL}app/user-verification`,
    createMortgage: `${baseURL}app/create-mortgage`,
    notification: `${baseURL}app/notifications`,
};
