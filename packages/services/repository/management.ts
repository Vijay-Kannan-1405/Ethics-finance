import { Request } from '../libraries/api';

//
export const getUsersList = (filter: string): Promise<IUserDetail[]> =>
    Request({
        method: 'get',
        url: `/v1/management/users?${filter}`,
    }).then((res) => res.data);

export const getUserDetail = (clientId: string): Promise<IUserDetail> =>
    Request(
        {
            method: 'post',
            url: '/v1/management/user/detail',
        },
        { clientId }
    ).then((res) => res.data);

export const updateUserDetail = (
    payload: { clientId: string } & Partial<{
        name: string;
        dob: string;
        status: string;
        role: string;
    }>
) =>
    Request(
        {
            method: 'put',
            url: '/v1/management/update-user',
        },
        payload
    );

export const updateServices = (payload: {
    clientId: string;
    gasExp: string;
    buildingInsuranceExp: string;
    eCertificateExp: string;
    epcExp: string;
}) =>
    Request(
        {
            method: 'put',
            url: 'v1/management/service-update',
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const updateUserDocument = (payload: {
    clientId: string;
    docId?: string;
    docType: string;
    url: string;
    mortgageId?: string;
    renewalDate?: string;
    issuedDate?: string;
}) =>
    Request(
        {
            method: 'post',
            url: '/v1/management/update-document',
        },
        payload
    );

export const updateDocumentStatus = (payload: {
    docId: string;
    status: string;
}) =>
    Request(
        {
            method: 'post',
            url: '/v1/management/update-document-status',
        },
        payload
    );

export const deleteDocument = (docId: string) =>
    Request(
        {
            method: 'delete',
            url: '/v1/management/delete-document',
        },
        { docId }
    );

export const assignCaseWorker = (payload: {
    handlerId: string;
    clientIDs: string[];
}) =>
    Request(
        { method: 'POST', url: '/v1/management/update-handler' },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const changeRole = (payload: { role: string; clientIDs: string[] }) =>
    Request(
        { method: 'POST', url: '/v1/management/update-role' },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const changeProgress = (payload: {
    progress: string;
    clientIDs: string[];
}) =>
    Request(
        { method: 'POST', url: '/v1/management/update-progress' },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

// Mortgages
export const createMortgage = (payload: Record<string, string>) =>
    Request(
        {
            method: 'POST',
            url: '/v1/management/create-mortgage',
        },
        payload
    ).then((res) => {
        window.showToast({
            type: res.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const getMortgageList = (
    clientId: string,
    filter: string
): Promise<ILargeRecord> =>
    Request(
        {
            method: 'post',
            url: `/v1/management/mortgages?${filter}`,
        },
        { clientId }
    ).then((res) => res.data);

export const getMortgageDetail = (mortgageId: string): Promise<ILargeRecord> =>
    Request(
        {
            method: 'post',
            url: '/v1/management/mortgage-detail',
        },
        { mortgageId }
    ).then((res) => {
        window.showToast({
            type: res?.error ? 'error' : 'success',
            message: res.message,
        });
        return res;
    });

export const getDashboardStats = (): Promise<IDashboardData> =>
    Request({
        method: 'get',
        url: `/v1/management/dashboard-stats`,
    }).then(async (res) => res?.data || {});

//
export interface IUserDetail {
    userId: string;
    addressId: string;
    userIdVisible: string;
    name: string;
    email: string;
    phoneNumber: string;
    dob: string;
    profileURL: string;
    role: string;
    status: string;
    createdAt: string;
    progress: string;
    doorNo: string;
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    latitude: number;
    longitude: number;
    idVerified: string;
    docStatus: string;
    publicKey: string;
    services: Iservice[];
    documents: IUserDoc[];
}

export interface Iservice {
    serviceName: string;
    expiryAt: string;
    isActive: number;
}

export interface IUserDoc {
    docId: string;
    mortgageId: string;
    mortgageIdVisible: string;
    uploadedBy: string;
    uploadedName: string;
    docType: string;
    url: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface IDashboardData {
    infoCards: {
        referrals: number;
        mortgageEnquiries: number;
        mortgageCertificates: number;
        applicationsSubmitted: number;
        offerIssued: number;
        completedCases: number;
        mortgageRenewals: number;
    };
    clientBrokerInfo: {
        recentClients: { name: string; email: string }[];
    };
    brokerInfo: {
        topBrokers: { name: string; completionRate: number }[];
    };
    recentActivity: {
        recentActivity: {
            userName: string;
            action: string;
            createdAt: string;
        }[];
    };
    chartData: {
        caseCompletionRate: {
            month: string;
            labels: string[];
            values: number[];
        }[];
    };
    avgCompletionTime: {
        avgCompletionTime: number;
    };
    mortgageChart: {
        mortgageTypeDistribution: {
            labels: string[];
            values: number[];
        };
    };
}
