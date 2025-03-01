import { useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { docTypes } from 'services/constants';
import { fullNameRegex } from 'services/constants/regex';
import { routes } from 'services/constants/routes';
import {
    findPlaces,
    getPlaceDetail,
    IAddress,
    IPlace,
} from 'services/repository/address';
import { updateAddress, uploadFile } from 'services/repository/authentication';

//
import {
    getUserDetail,
    getMortgageList,
    IUserDetail,
    updateUserDetail,
    getUsersList,
    updateUserDocument,
    updateServices,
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
        className: 'max-w-[350px]',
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
    const [editOpen, setEditOpen] = useState('');
    const [data, setData] = useState<ILargeRecord>([]);
    const [users, setUsers] = useState<IUserDetail[]>([]);
    const [detail, setDetail] = useState<IUserDetail>();
    const [mortgage, setMortgage] = useState<ILargeRecord>();
    const [formDocType, setFormDocType] = useState<IDocType>();
    const [inputText, setInputText] = useState('');
    const [places, setPlaces] = useState<IPlace[]>([]);
    const [placeId, setPlaceId] = useState('');
    const [localAddress, setLocalAddress] =
        useState<Omit<IAddress, 'addressId'>>();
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
                    value: formDocType || '',
                    options: Object.entries(docTypes)
                        .slice(6, -1)
                        .map(([key, value]) => ({
                            id: key,
                            label: value,
                        })),
                    required: true,
                    requiredLabel: 'Please select document type',
                    onChange: (field) => {
                        setFormDocType(field.value);
                    },
                },
                ...(formDocType === 'offerIssue'
                    ? {
                          issuedDate: {
                              label: 'Offer Issued Date',
                              placeHolder: 'Select date',
                              type: 'date',
                              value: data?.issuedDate || '',
                              required: true,
                              requiredLabel: 'Please select offer issued date',
                              min: new Date().toISOString().slice(0, 10),
                          },
                          renewalDate: {
                              label: 'Product Renewal Date',
                              placeHolder: 'Select date',
                              type: 'date',
                              value: data?.renewalDate || '',
                              required: true,
                              requiredLabel: 'Please select renewal date',
                              min: new Date().toISOString().slice(0, 10),
                              validations: [
                                  {
                                      type: 'function',
                                      validate: (values) => {
                                          const issuedDate = new Date(
                                              values.issuedDate
                                          );
                                          const renewalDate = new Date(
                                              values.renewalDate
                                          );

                                          if (
                                              isNaN(issuedDate.getTime()) ||
                                              isNaN(renewalDate.getTime())
                                          )
                                              return 'Please select offer issued date';

                                          if (renewalDate <= issuedDate)
                                              return 'Renewal date must be later than the issued date';

                                          return '';
                                      },
                                  },
                              ],
                          },
                      }
                    : {}),
                file: {
                    type: 'file',
                    label: 'Upload your file here',
                    required: true,
                    value: [],
                    requiredLabel: 'Please upload a file',
                    layoutClass: '!grid-cols-1',
                    size: '!h-52 w-full',
                    accept: 'image/jpeg,image/png,image/jpg,application/pdf',
                    // icon: (
                    //     <SvgIcon
                    //         path="/icons/svg/app/upload.svg"
                    //         className="w-10 h-10 text-gray-400"
                    //     />
                    // ),
                },
            }) as Record<string, IFormField>,
        [formDocType]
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
                params.value
                    ? new Date(params.value)
                          .toLocaleDateString()
                          .split('/')
                          .reverse()
                          .join('-')
                    : '-',
        },
        {
            field: 'renewalDate',
            header: 'Renewal Date',
            cell: (params) =>
                params.value
                    ? new Date(params.value)
                          .toLocaleDateString()
                          .split('/')
                          .reverse()
                          .join('-')
                    : '-',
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
                    className="app-button-fill !rounded-full !text-sm !py-1.5"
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
                userInfo: {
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
                                label: 'Client',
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
                },
                address: {
                    findAddress: {
                        label: 'Find your address',
                        type: 'autocomplete',
                        options: places.map((p) => ({
                            id: p.place_id,
                            label: p.description,
                        })),
                        disableFilter: true,
                        onChange: (field: ILargeRecord) => {
                            if (field.id) {
                                setPlaceId(field.value);
                            } else {
                                setInputText(field.value);
                            }
                        },
                        value: data?.findAddress || inputText,
                        required: true,
                        requiredLabel: 'Please find your address here',
                        alignClass: 'col-span-2',
                    },
                    doorNo: {
                        label: 'Door No',
                        placeHolder: 'Enter your door no',
                        type: 'text',
                        required: true,
                        value: localAddress?.doorNo || detail?.doorNo || '',
                        requiredLabel: 'Please enter door no',
                    },
                    street: {
                        label: 'Address line 2',
                        placeHolder: 'Enter your street',
                        type: 'text',
                        required: true,
                        value: localAddress?.street || detail?.street || '',
                        requiredLabel: 'Please enter street',
                    },
                    city: {
                        label: 'City',
                        placeHolder: 'Enter your city',
                        type: 'text',
                        required: true,
                        value: localAddress?.city || detail?.city || '',
                        requiredLabel: 'Please enter city',
                    },
                    state: {
                        label: 'State',
                        placeHolder: 'Enter your state',
                        type: 'text',
                        required: true,
                        value: localAddress?.state || detail?.state || '',
                        requiredLabel: 'Please enter state',
                    },
                    zipCode: {
                        label: 'Zip code',
                        placeHolder: 'Enter your zip code',
                        type: 'text',
                        required: true,
                        value: localAddress?.zipCode || detail?.zipCode || '',
                        requiredLabel: 'Please enter zip code',
                    },
                    country: {
                        label: 'Country',
                        placeHolder: 'Enter your country',
                        type: 'text',
                        required: true,
                        value: detail?.country || localAddress?.country || '',
                        requiredLabel: 'Please enter country',
                    },
                },
                service: {
                    gasExp: {
                        label: 'Gas expiry date',
                        placeHolder: 'Enter gas expiry date',
                        type: 'date',
                        value:
                            detail?.services?.find(
                                (s) => s.serviceName === 'Gas'
                            )?.expiryAt || '',
                    },
                    buildingInsuranceExp: {
                        label: 'Building insurance expiry date',
                        placeHolder: 'Enter building insurance expiry date',
                        type: 'date',
                        value:
                            detail?.services?.find(
                                (s) => s.serviceName === 'Building Insurance'
                            )?.expiryAt || '',
                    },
                    eCertificateExp: {
                        label: 'E certificate expiry date',
                        placeHolder: 'Enter e certificate expiry date',
                        type: 'date',
                        value:
                            detail?.services?.find(
                                (s) => s.serviceName === 'E certificate'
                            )?.expiryAt || '',
                    },
                    epcExp: {
                        label: 'EPC expiry date',
                        placeHolder: 'Enter gas expiry date',
                        type: 'date',
                        value:
                            detail?.services?.find(
                                (s) => s.serviceName === 'EPC'
                            )?.expiryAt || '',
                    },
                },
            })[editOpen] as Record<string, Record<string, IFormField>>,
        [detail, editOpen, places?.length, localAddress, inputText]
    );

    const handleEditOpen = (type = '') => setEditOpen(type);

    const updateCall = async (payload: ILargeRecord) => {
        let result = null;
        if (editOpen === 'userInfo') {
            result = await updateUserDetail({
                clientId: detail!.userId,
                name: payload.name,
                dob: payload.dob,
                status: payload.status,
                role: payload.role,
            });
        } else if (editOpen === 'address') {
            result = await updateAddress({
                addressId: detail!.addressId,
                doorNo: payload.doorNo,
                street: payload.street,
                city: payload.city,
                state: payload.state,
                zipCode: payload.zipCode,
                country: payload.country,
                latitude: detail?.latitude || localAddress!.latitude,
                longitude: detail?.longitude || localAddress!.longitude,
            });
        } else if (editOpen === 'service') {
            result = await updateServices({
                clientId: detail!.userId,
                gasExp: payload.gasExp,
                buildingInsuranceExp: payload.buildingInsuranceExp,
                eCertificateExp: payload.eCertificateExp,
                epcExp: payload.epcExp,
            });
        }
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
            renewalDate: payload.renewalDate,
            issuedDate: payload.issuedDate,
        });
        if (!result.error) {
            setMortgage(undefined);
            getUserDetail(state?.userId).then(setDetail);
            if (payload.renewalDate) {
                getMortgageList(detail!.userId, '').then(setData);
            }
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

    useEffect(() => {
        if (inputText) {
            const timer = setTimeout(() => {
                findPlaces(inputText).then((res) => setPlaces(res));
            }, 500);

            return () => {
                clearTimeout(timer);
            };
        }
    }, [inputText]);

    useEffect(() => {
        if (placeId) {
            getPlaceDetail(placeId).then((res) => {
                let doorNo = '';
                let street = '';
                let city = '';
                let state = '';
                let country = '';
                let zipCode = '';

                const location = res.geometry.location;

                for (const component of res.address_components) {
                    const componentType = component.types[0];

                    switch (componentType) {
                        case 'street_number':
                            doorNo = component.long_name;
                            break;

                        case 'route':
                            street = component.long_name;
                            break;

                        case 'locality':
                            city = component.long_name;
                            break;

                        case 'postal_town':
                            city = component.long_name;
                            break;

                        case 'administrative_area_level_1':
                            state = component.long_name;
                            break;

                        case 'country':
                            country = component.long_name;
                            break;

                        case 'postal_code':
                            zipCode = component.long_name;
                            break;

                        case 'postal_code_suffix':
                            zipCode += `-${component.long_name}`;
                            break;
                    }
                }

                setLocalAddress({
                    doorNo,
                    street,
                    city,
                    state,
                    country,
                    zipCode,
                    latitude: location.lat,
                    longitude: location.lng,
                });
            });
        }
    }, [placeId]);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex max-sm:flex-col md:items-center justify-between gap-2">
                <div className="flex flex-col gap-2">
                    <p className="text-2xl font-bold">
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
                        className="app-button-fill flex items-center gap-2 !bg-black"
                        onClick={() =>
                            navigate(routes.messages, {
                                state: {
                                    userId: detail?.userId,
                                },
                            })
                        }
                    >
                        <SvgIcon
                            path="/icons/svg/app/message.svg"
                            className="w-4 h-4 -ml-1"
                        />
                        Chat
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="app-container flex flex-col gap-3 !p-0 !text-sm overflow-hidden">
                    <div className="bg-primary-100 px-4 py-3 flex justify-between items-center">
                        <p className="font-bold text-base text-primary-500">
                            Personal Information
                        </p>
                        {user?.role !== 'introducer' && (
                            <button
                                className="p-2 text-primary-500 flex gap-1 items-center"
                                onClick={() => handleEditOpen('userInfo')}
                            >
                                <SvgIcon
                                    path="/icons/svg/new/edit.svg"
                                    className="w-4 h-4"
                                />
                                Edit
                            </button>
                        )}
                    </div>
                    <div className="p-4 flex flex-col gap-5">
                        {[
                            {
                                title: 'Created At',
                                value: detail?.createdAt
                                    ? new Date(detail.createdAt)
                                          .toLocaleDateString()
                                          .split('/')
                                          .reverse()
                                          .join('-')
                                    : '-',
                            },
                            {
                                title: 'Status',
                                value: (
                                    <span className="font-bold text-white text-xs bg-black p-1 px-2 rounded-md capitalize">
                                        {detail?.progress}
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
                        ].map((d) => (
                            <div className="flex gap-2 items-center justify-between">
                                <p className="text-gray-500">{d.title}</p>
                                <p className="text-right max-w-sm">
                                    {d.value || 'None'}
                                </p>
                            </div>
                        ))}
                        <div className="flex gap-2 items-center justify-between">
                            <p className="text-gray-500">Address</p>
                            <div className="flex gap-2">
                                <p className="text-right max-w-sm">
                                    {[
                                        detail?.doorNo,
                                        detail?.street,
                                        detail?.city,
                                        detail?.state,
                                        detail?.country,
                                        detail?.zipCode,
                                    ].join(', ')}
                                </p>
                                {user?.role !== 'introducer' && (
                                    <button
                                        className="p-2 text-primary-500 flex gap-1 items-center"
                                        onClick={() =>
                                            handleEditOpen('address')
                                        }
                                    >
                                        <SvgIcon
                                            path="/icons/svg/new/edit.svg"
                                            className="w-4 h-4"
                                        />
                                        Edit
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="app-container flex flex-col gap-3 !p-0 !text-sm overflow-hidden">
                    <div className="bg-primary-100 px-4 py-3 flex justify-between items-center">
                        <p className="font-bold mb-2 text-base text-primary-500">
                            Additional Details
                        </p>
                        {user?.role !== 'introducer' && (
                            <button
                                className="p-2 text-primary-500 flex gap-1 items-center"
                                onClick={() => handleEditOpen('service')}
                            >
                                <SvgIcon
                                    path="/icons/svg/new/edit.svg"
                                    className="w-4 h-4"
                                />
                                Edit
                            </button>
                        )}
                    </div>
                    <div className="p-4 flex flex-col gap-5">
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
            </div>
            {user?.role !== 'introducer' &&
            detail?.role !== 'caseWorker' &&
            detail?.userId ? (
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
            <DialogView open={!!editOpen} close={() => handleEditOpen('')}>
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
                                    onClick={() => handleEditOpen('')}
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
            <DialogView
                open={!!mortgage}
                close={() => {
                    setFormDocType(undefined);
                    setMortgage(undefined);
                }}
            >
                <div className="flex flex-col gap-2 p-5 w-[300px] sm:w-[600px]">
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
