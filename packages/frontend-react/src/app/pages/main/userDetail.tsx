import { useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { docTypes } from 'services/constants';
import { fullNameRegex } from 'services/constants/regex';
import { routes } from 'services/constants/routes';
import { uploadFile } from 'services/repository/authentication';

//
import {
    getUserDetail,
    getMortgageList,
    IUserDetail,
    updateUserDetail,
    getUsersList,
    updateUserDocument,
} from 'services/repository/management';
import { Avatar } from 'src/app/components/avatar';
import { DialogView } from 'src/app/components/dialog';
import { Filter } from 'src/app/components/filter';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';
import { StatusTag } from 'src/app/components/statusTag';
import SvgIcon from 'src/app/components/svg';
import { ITable, Table } from 'src/app/components/table';
import { UserContext } from 'src/providers/context';

//
const filterForm = {
    filter: {
        type: 'text',
        className: 'max-w-[250px]',
        size: 'p-2 px-3',
        placeHolder: 'Search...',
        startIcon: (
            <SvgIcon
                path="/icons/svg/app/search.svg"
                className="w-5 h-5 ml-3 -mr-1"
            />
        ),
        noError: true,
    },
    status: {
        type: 'select',
        className: 'max-w-[250px]',
        size: 'p-2 px-3',
        placeHolder: 'Status',
        options: [
            { id: '', label: 'all' },
            { id: 'active', label: 'Active' },
            { id: 'inactive', label: 'Inactive' },
        ],
        noError: true,
    },
} as Record<string, IFormField>;

const userFilterForm = {
    filter: {
        type: 'text',
        className: 'max-w-[250px]',
        size: 'p-2 px-3',
        placeHolder: 'Search...',
        startIcon: (
            <SvgIcon
                path="/icons/svg/app/search.svg"
                className="w-5 h-5 ml-3 -mr-1"
            />
        ),
        noError: true,
    },
    status: {
        type: 'select',
        className: 'max-w-[250px]',
        size: 'p-2 px-3',
        placeHolder: 'Status',
        options: [
            { id: '', label: 'All' },
            { id: 'verified', label: 'Verified' },
            { id: 'pending', label: 'Pending' },
        ],
        noError: true,
    },
} as Record<string, IFormField>;

export default () => {
    const user = useContext(UserContext);
    const [editOpen, setEditOpen] = useState(false);
    const [data, setData] = useState<ILargeRecord>([]);
    const [users, setUsers] = useState<IUserDetail[]>([]);
    const [detail, setDetail] = useState<IUserDetail>();
    const [mortgage, setMortgage] = useState<ILargeRecord>();
    const { state } = useLocation();
    const navigate = useNavigate();

    const verified = useMemo(
        () =>
            detail?.idVerified === 'verified' &&
            detail?.docStatus === 'verified',
        [detail?.idVerified, detail?.docStatus]
    );

    const documentForm = useMemo(
        () =>
            ({
                docType: {
                    label: 'Document Type',
                    placeHolder: 'Select document type',
                    type: 'select',
                    options: Object.entries(docTypes)
                        .slice(6, -1)
                        .map(([key, value]) => ({
                            id: key,
                            label: value,
                        })),
                    required: true,
                    requiredLabel: 'Please select document type',
                },
                file: {
                    type: 'file',
                    label: 'Upload your file here',
                    required: true,
                    value: [],
                    requiredLabel: 'Please upload a file',
                    layoutClass: '!grid-cols-1 p-3',
                    size: '!h-52 w-full',
                    accept: 'image/*',
                    // icon: (
                    //     <SvgIcon
                    //         path="/icons/svg/app/upload.svg"
                    //         className="w-10 h-10 text-gray-400"
                    //     />
                    // ),
                },
            }) as Record<string, IFormField>,
        []
    );

    const mortgageColumns: ITable['columns'] = [
        {
            field: 'mortgageIdVisible',
            header: 'Mortgage ID',
        },
        {
            field: 'type',
            header: 'Type',
            cell: (params) => <p className="capitalize">{params.value}</p>,
        },
        {
            field: 'provider',
            header: 'Provider',
        },
        {
            field: 'propertyValue',
            header: 'Property value',
            cell: (params) => (
                <>
                    {user?.currency}
                    {parseFloat(params.value).toLocaleString()}
                </>
            ),
        },
        {
            field: 'amount',
            header: 'Mortgage Amount',
            cell: (params) => (
                <>
                    {user?.currency}
                    {parseFloat(params.value).toLocaleString()}
                </>
            ),
        },
        {
            field: 'interest',
            header: 'Interest Rate',
            cell: (params) => <>{parseFloat(params.value).toLocaleString()}%</>,
        },
        {
            field: 'issuedDate',
            header: 'Issued Date',
            cell: (params) =>
                new Date(params.value)
                    .toLocaleDateString()
                    .split('/')
                    .reverse()
                    .join('-'),
        },
        {
            field: 'renewalDate',
            header: 'Renewal Date',
            cell: (params) =>
                new Date(params.value)
                    .toLocaleDateString()
                    .split('/')
                    .reverse()
                    .join('-'),
        },
        // {
        //     field: 'status',
        //     header: 'Status',
        // },
        {
            field: '',
            header: 'Certificates',
            cell: (params) => (
                <div className="flex gap-1">
                    <button
                        className="app-button !px-2"
                        onClick={() =>
                            navigate(routes.userVerification, {
                                state: {
                                    userId: params.row.userId,
                                },
                            })
                        }
                    >
                        <SvgIcon
                            path="/icons/svg/app/view.svg"
                            className="w-5 h-5"
                        />
                    </button>
                    <button
                        className="app-button !px-2"
                        onClick={() => setMortgage(params.row)}
                    >
                        <SvgIcon
                            path="/icons/svg/app/upload.svg"
                            className="w-5 h-5"
                        />
                    </button>
                </div>
            ),
        },
    ];

    const usersColumns: ITable['columns'] = [
        {
            field: 'name',
            header: 'Client Name',
            cell: (params) => (
                <div className="flex gap-1 items-center w-fit">
                    <Avatar name={params.row.name} />
                    <div className="flex flex-col gap-1">
                        <p className="whitespace-nowrap truncate">
                            {params.row.name}
                            <br />
                            {params.row.email}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            field: 'userIdVisible',
            header: 'Client ID',
            cellClass: 'max-w-16 truncate',
        },
        {
            field: 'phoneNumber',
            header: 'Phone number',
        },
        {
            field: 'idVerified',
            header: 'ID Check Status',
            cell: (params) => (
                <div
                    className="cursor-pointer"
                    onClick={() =>
                        navigate(routes.userVerification, {
                            state: {
                                userId: params.row.userId,
                            },
                        })
                    }
                >
                    <StatusTag status={params.value} />
                </div>
            ),
        },
        {
            field: 'docStatus',
            header: 'Documents',
            cell: (params) => (
                <div
                    className="cursor-pointer"
                    onClick={() =>
                        navigate(routes.userVerification, {
                            state: {
                                userId: params.row.userId,
                            },
                        })
                    }
                >
                    <StatusTag status={params.value} />
                </div>
            ),
        },
        {
            field: '',
            header: '',
            cell: (params) => (
                <button
                    className="app-button !rounded-full !text-xs !py-1.5"
                    onClick={() =>
                        navigate(routes.userDetail, {
                            state: {
                                userId: params.row.userId,
                            },
                        })
                    }
                >
                    View
                </button>
            ),
        },
    ];

    const form = useMemo(
        () =>
            ({
                name: {
                    label: 'Name',
                    placeHolder: 'Enter your name',
                    type: 'text',
                    required: true,
                    value: detail?.name || '',
                    requiredLabel: 'Please enter your name',
                    validations: [
                        {
                            type: 'regex',
                            validate: fullNameRegex,
                            message: 'Invalid name',
                        },
                    ],
                },
                dob: {
                    label: 'Date of birth',
                    placeHolder: 'Select your date of birth',
                    type: 'date',
                    required: true,
                    value: detail?.dob
                        ? new Date(detail?.dob)
                              .toLocaleDateString()
                              .split('/')
                              .reverse()
                              .join('-')
                        : '',
                    requiredLabel: 'Please select date of birth',
                },
                status: {
                    label: 'Status',
                    placeHolder: 'Select status',
                    type: 'select',
                    options: [
                        { id: 'active', label: 'Active' },
                        {
                            id: 'inactive',
                            label: 'Inactive',
                        },
                    ],
                    value: detail?.status || '',
                },
                role: {
                    label: 'Role',
                    placeHolder: 'Select role',
                    type: 'select',
                    options: [
                        // { id: 'admin', label: 'Admin' },
                        {
                            id: 'introducer',
                            label: 'Introducer',
                        },
                        {
                            id: 'caseWorker',
                            label: 'Case Worker',
                        },
                        {
                            id: 'user',
                            label: 'User',
                        },
                    ],
                    value: detail?.role || '',
                },
                email: {
                    label: 'Email',
                    placeHolder: 'Enter your email',
                    type: 'text',
                    required: true,
                    value: detail?.email || '',
                    requiredLabel: 'Please enter your email',
                    disabled: true,
                },
                phoneNumber: {
                    label: 'Phone number',
                    placeHolder: 'Enter your phone number',
                    type: 'text',
                    required: true,
                    value: detail?.phoneNumber || '',
                    requiredLabel: 'Please enter your phone number',
                    disabled: true,
                },
            }) as Record<string, IFormField>,
        [detail]
    );

    const handleEditOpen = () => setEditOpen((prev) => !prev);

    const updateCall = async (payload: ILargeRecord) => {
        const result = await updateUserDetail({
            clientId: detail!.userId,
            name: payload.name,
            dob: payload.dob,
            status: payload.status,
            role: payload.role,
        });
        if (!result.error) {
            getUserDetail(state?.userId).then(setDetail);
            handleEditOpen();
        }
        return !result.error;
    };

    const documentCall = async (payload: ILargeRecord) => {
        const fileURL = await uploadFile(payload.file[0]);
        const docId = detail?.documents?.find(
            (d) =>
                d.mortgageId === mortgage.mortgageId &&
                d.docType === payload.docType
        )?.docId;
        const result = await updateUserDocument({
            clientId: detail!.userId!,
            docId,
            docType: payload.docType,
            url: fileURL,
            mortgageId: mortgage.mortgageId,
        });
        if (!result.error) {
            setMortgage(undefined);
            getUserDetail(state?.userId).then(setDetail);
        }
        return !result.error;
    };

    useEffect(() => {
        if (!state?.userId) navigate(-1);
        else
            getUserDetail(state?.userId).then((res) => {
                if (res) setDetail(res);
                else navigate(-1);
            });
    }, [state?.userId]);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex max-sm:flex-col md:items-center justify-between gap-2">
                <div className="flex flex-col gap-2">
                    <p className="text-2xl font-bold text-primary-500">
                        {detail?.name}{' '}
                        {/* <span className="text-sm text-gray-500 capitalize">
                            ({detail?.role})
                        </span> */}
                    </p>
                    <p className="text-gray-400">
                        Customer ID : {detail?.userIdVisible}
                    </p>
                </div>
                <div className="flex gap-2 self-end">
                    <button
                        className="app-button-fill gap-2"
                        onClick={handleEditOpen}
                    >
                        Edit
                    </button>
                    <button className="app-button flex items-center gap-2">
                        <SvgIcon
                            path="/icons/svg/app/chat.svg"
                            className="w-4 h-4 -ml-1"
                        />
                        Chat
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="app-container flex flex-col gap-3 !p-4 !text-sm">
                    <p className="font-bold mb-2 text-base">
                        Personal Information
                    </p>
                    {[
                        {
                            title: 'Status',
                            value: (
                                <span className="font-bold text-white bg-black p-0.5 px-2 rounded-md capitalize">
                                    {detail?.status}
                                </span>
                            ),
                        },
                        {
                            icon: (
                                <SvgIcon
                                    path="/icons/svg/app/calendar.svg"
                                    className="w-4 h-4 text-gray-500"
                                />
                            ),
                            title: 'Date of Birth',
                            value: detail?.dob,
                        },
                        {
                            icon: (
                                <SvgIcon
                                    path="/icons/svg/app/call.svg"
                                    className="w-4 h-4 text-gray-500"
                                />
                            ),
                            title: 'Phone',
                            value: detail?.phoneNumber,
                        },
                        {
                            icon: (
                                <SvgIcon
                                    path="/icons/svg/app/mail.svg"
                                    className="w-4 h-4 text-gray-500"
                                />
                            ),
                            title: 'Email',
                            value: detail?.email,
                        },
                        {
                            icon: (
                                <SvgIcon
                                    path="/icons/svg/app/location.svg"
                                    className="w-4 h-4 text-gray-500"
                                />
                            ),
                            title: 'Address',
                            value: [
                                detail?.doorNo,
                                detail?.street,
                                detail?.city,
                                detail?.state,
                                detail?.country,
                                detail?.zipCode,
                            ].join(', '),
                        },
                    ].map((d) => (
                        <div className="flex gap-2 items-center justify-between">
                            <p className="text-gray-500">{d.title}</p>
                            <p className="text-right max-w-sm">
                                {d.value || 'None'}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="app-container flex flex-col gap-3 !p-4 !text-sm">
                    <p className="font-bold mb-2 text-base">
                        Additional Details
                    </p>
                    {detail?.services?.map((service) => (
                        <div className="flex gap-2 items-center justify-between">
                            <p className="text-gray-500">{`${service?.serviceName} service ${service.isActive ? 'expired' : 'will expiry'} at`}</p>
                            <p className="text-right max-w-sm">
                                {service.expiryAt}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            {detail?.role !== 'caseWorker' && detail?.userId ? (
                <>
                    <p className="font-bold mb-2 text-base">Mortgages</p>
                    <div className="flex gap-2 max-sm:flex-col items-center justify-between">
                        <Filter
                            form={filterForm}
                            call={async (filter) => {
                                return await getMortgageList(
                                    detail?.userId,
                                    filter || ''
                                );
                            }}
                            setData={setData}
                        />
                        <button
                            className={`app-button-fill gap-2 ${verified ? '' : '!bg-gray-400 !border-gray-400'}`}
                            disabled={!verified}
                            onClick={() =>
                                navigate(routes.createMortgage, {
                                    state: {
                                        userId: detail?.userId,
                                    },
                                })
                            }
                        >
                            <SvgIcon
                                path="/icons/svg/app/add.svg"
                                className="w-4 h-4"
                            />
                            New Mortgage
                        </button>
                    </div>
                    <Table columns={mortgageColumns} data={data} />
                </>
            ) : (
                <></>
            )}
            {detail?.userId &&
            ['introducer', 'caseWorker'].includes(detail.role) ? (
                <>
                    <p className="font-bold mb-2 text-base">Customers</p>
                    <div className="flex gap-2 max-sm:flex-col items-center justify-between">
                        <Filter
                            form={userFilterForm}
                            call={(filter) =>
                                getUsersList(
                                    `handlerId=${detail?.userId}&${filter}`
                                )
                            }
                            setData={setUsers}
                        />
                    </div>
                    <Table columns={usersColumns} data={users} />
                </>
            ) : (
                <></>
            )}
            <DialogView open={editOpen} close={handleEditOpen}>
                <div className="flex flex-col gap-2 rounded-md max-w-screen-sm p-5">
                    <p className="text-xl font-bold mb-5">Edit Details</p>
                    <FormBuilder
                        form={form}
                        call={updateCall}
                        layoutClass={`gap-1 sm:gap-2 sm:grid-cols-2`}
                        formBottom={
                            <div className="flex gap-2 self-end ml-auto col-span-2">
                                <button
                                    className="app-button"
                                    type="button"
                                    onClick={handleEditOpen}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="app-button-fill"
                                    type="submit"
                                >
                                    Save
                                </button>
                            </div>
                        }
                    />
                </div>
            </DialogView>
            <DialogView open={!!mortgage} close={() => setMortgage(undefined)}>
                <div className="flex flex-col gap-2 p-5 max-w-sm w-[400px]">
                    <p className="text-xl text-center font-bold mb-4">
                        Upload document
                    </p>
                    <p className="my-4">
                        Mortgage ID : <b>{mortgage?.mortgageIdVisible}</b>
                    </p>
                    <FormBuilder
                        form={documentForm}
                        call={documentCall}
                        buttonText="Submit"
                        buttonClass="m-auto self-center"
                    />
                </div>
            </DialogView>
        </div>
    );
};
