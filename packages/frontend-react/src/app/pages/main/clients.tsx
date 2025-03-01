import { useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

//
import { routes } from 'services/constants/routes';
import {
    assignCaseWorker,
    changeProgress,
    changeRole,
    getUsersList,
    IUserDetail,
} from 'services/repository/management';
import { generateKey } from 'services/repository/utils';
import { Avatar } from 'src/app/components/avatar';
import { DialogView } from 'src/app/components/dialog';
import { Filter } from 'src/app/components/filter';
import { IFormField } from 'src/app/components/form/form.types';
import { TextField } from 'src/app/components/form/textField';
import { StatusTag } from 'src/app/components/statusTag';
import { ITable, Table } from 'src/app/components/table';
import { UserContext } from 'src/providers/context';
import SvgIcon from 'src/app/components/svg';

//
export default () => {
    const user = useContext(UserContext);
    const navigate = useNavigate();
    const [selectedIDs, selectIDs] = useState<string[]>([]);
    const [caseWorkerID, setCaseWorkerID] = useState('');
    const [role, setRole] = useState('');
    const [progress, setProgress] = useState('');
    const [data, setData] = useState<IUserDetail[]>([]);
    const [caseWorkers, setCaseWorkers] = useState<IUserDetail[]>([]);
    const [tab, setTab] = useState('all');
    const [confirmation, setConfirmation] = useState('');

    const tabs = [
        { label: 'All clients', key: 'all' },
        { label: 'Applications in progress', key: 'pending' },
        { label: 'Completed Mortgages', key: 'verified' },
    ];

    const columns: ITable['columns'] = useMemo(
        () => [
            ...(user?.role && ['admin', 'caseWorker'].includes(user.role)
                ? [
                      {
                          field: '',
                          headerCell: (
                              <button className="ml-2 flex items-center justify-center">
                                  <input
                                      type="checkbox"
                                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                      checked={
                                          selectedIDs.length !== 0 &&
                                          selectedIDs.length ===
                                              data.filter(
                                                  (u) =>
                                                      u.idVerified ===
                                                      'verified'
                                              ).length
                                      }
                                      onClick={() => {
                                          if (
                                              selectedIDs.length ===
                                              data.filter(
                                                  (u) =>
                                                      u.idVerified ===
                                                      'verified'
                                              ).length
                                          )
                                              selectIDs([]);
                                          else
                                              selectIDs(
                                                  data
                                                      .filter(
                                                          (u) =>
                                                              u.idVerified ===
                                                              'verified'
                                                      )
                                                      .map((u) => u.userId)
                                              );
                                      }}
                                  />
                              </button>
                          ),
                          cell: (params: ILargeRecord) => (
                              <button className="ml-2 flex items-center justify-center">
                                  <input
                                      type="checkbox"
                                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                      checked={selectedIDs.includes(
                                          params.row.userId
                                      )}
                                      disabled={
                                          params.row.idVerified !== 'verified'
                                      }
                                      onClick={() =>
                                          selectIDs((prev) => {
                                              let data = [...prev];
                                              if (
                                                  prev.includes(
                                                      params.row.userId
                                                  )
                                              )
                                                  data = data.filter(
                                                      (v) =>
                                                          v !==
                                                          params.row.userId
                                                  );
                                              else data.push(params.row.userId);
                                              return data;
                                          })
                                      }
                                  />
                              </button>
                          ),
                      },
                  ]
                : []),
            {
                field: 'createdAt',
                header: 'Created On',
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
                field: 'handlerName',
                header: 'Assignee',
            },
            {
                field: 'progress',
                header: 'User Status',
                cell: (params) => <p className="capitalize">{params.value}</p>,
            },
            {
                field: 'idVerified',
                header: 'ID Check Status',
                cell: (params) => (
                    <div
                        className="cursor-pointer"
                        onClick={() => {
                            if (
                                user?.role &&
                                ['admin', 'caseWorker'].includes(user.role)
                            ) {
                                navigate(routes.userVerification, {
                                    state: {
                                        userId: params.row.userId,
                                    },
                                });
                            }
                        }}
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
                        onClick={() => {
                            if (
                                user?.role &&
                                ['admin', 'caseWorker'].includes(user.role)
                            ) {
                                navigate(routes.userVerification, {
                                    state: {
                                        userId: params.row.userId,
                                    },
                                });
                            }
                        }}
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
                        onClick={() => {
                            navigate(routes.userDetail, {
                                state: {
                                    userId: params.row.userId,
                                },
                            });
                        }}
                    >
                        View
                    </button>
                ),
            },
        ],
        [user?.role, selectedIDs, data.length]
    );

    const filterForm = useMemo(
        () =>
            ({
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
                progress: {
                    type: 'select',
                    className: 'sm:max-w-[250px]',
                    size: 'p-2 px-3',
                    placeHolder: 'Status',
                    value: '',
                    options: [
                        { id: '', label: 'All status' },
                        {
                            id: 'unActivated',
                            label: 'Unactivated',
                        },
                        {
                            id: 'mortgageEnquiry',
                            label: 'Mortgage Enquiry',
                        },
                        {
                            id: 'mortgageCertificateSent',
                            label: 'Mortgage Certificate Sent',
                        },
                        {
                            id: 'applicationSubmitted',
                            label: 'Application Submitted',
                        },
                        {
                            id: 'valuation&Survey',
                            label: 'Valuation & Survey',
                        },
                        {
                            id: 'offerIssued',
                            label: 'Offer Issued',
                        },
                        {
                            id: 'exchangeContracts',
                            label: 'Exchange Contracts',
                        },
                    ],
                    noError: true,
                },
            }) as Record<string, IFormField>,
        [tab]
    );

    const handleConfirmation = (type = '') => {
        setConfirmation(type);
        if (!type) {
            setCaseWorkerID('');
            setRole('');
            setProgress('');
        }
    };

    const handleUpdate = async (
        type: 'assignee' | 'role' | 'progress',
        value: string
    ) => {
        if (
            (!value && type === 'assignee') ||
            (!value && type === 'role') ||
            (!value && type === 'progress')
        ) {
            window.showToast({
                type: 'error',
                message: `Please select ${{ assignee: 'case worker to assign', role: 'role to change', progress: 'status to update' }[type]}`,
            });
        } else if (!selectedIDs.length) {
            window.showToast({
                type: 'error',
                message: 'Please select users',
            });
            setCaseWorkerID('');
            setRole('');
            setProgress('');
        } else setConfirmation(type);
    };

    const confirmCall = async () => {
        if (confirmation === 'assignee') {
            await assignCaseWorker({
                handlerId: caseWorkerID,
                clientIDs: selectedIDs,
            });
            getUsersList(``).then(setData);
        } else if (confirmation === 'role') {
            await changeRole({
                role,
                clientIDs: selectedIDs,
            });
            getUsersList(``).then(setData);
            if (role === 'caseWorker') {
                getUsersList(`role=caseWorker`).then(setCaseWorkers);
            }
        } else if (confirmation === 'progress') {
            await changeProgress({
                progress,
                clientIDs: selectedIDs,
            });
            getUsersList(``).then(setData);
        }
        selectIDs([]);
        setCaseWorkerID('');
        setRole('');
        setProgress('');
        handleConfirmation();
    };

    useEffect(() => {
        getUsersList(`role=caseWorker`).then(setCaseWorkers);
    }, []);

    return (
        <>
            <div className="flex gap-2 w-full flex-col md:flex-row items-center">
                <div className="flex flex-col gap-2 self-start">
                    <p className="text-2xl font-bold">Clients</p>
                    <p className="text-gray-500 my-2">
                        Manage and view all mortgage client details
                    </p>
                </div>
                <button
                    className="app-button-fill gap-2 ml-auto"
                    onClick={() => navigate(routes.signUp)}
                >
                    <SvgIcon
                        path="/icons/svg/app/add.svg"
                        className="w-3 h-3"
                    />
                    Add New Client
                </button>
            </div>
            {user?.role === 'admin' ? (
                <div className="flex gap-2 mb-4 max-sm:flex-col items-center">
                    <TextField
                        name="caseWorker"
                        type="autocomplete"
                        label="Assign Caseworker"
                        placeHolder="Select Caseworker"
                        options={caseWorkers.map((c) => ({
                            id: c.userId,
                            label: c.name,
                        }))}
                        onChange={(field) => {
                            setCaseWorkerID(field.value);
                            handleUpdate('assignee', field.value);
                        }}
                        value={caseWorkerID}
                        size="p-2"
                        layoutClass="sm:max-w-52"
                        className="sm:!w-fit"
                        noError={true}
                    />
                    {/* <button
                        className="app-button-fill gap-2"
                        onClick={() => handleUpdate('assignee')}
                    >
                        <SvgIcon
                            path="/icons/svg/app/user.svg"
                            className="w-4 h-4"
                        />
                        Assign Caseworker
                    </button> */}
                    <TextField
                        name="role"
                        type="select"
                        label="Change Role"
                        placeHolder="Select Role"
                        options={[
                            // { id: 'admin', label: 'Admin' },
                            {
                                id: 'introducer',
                                label: 'Introducer',
                            },
                            {
                                id: 'caseWorker',
                                label: 'Case Worker',
                            },
                            // {
                            //     id: 'user',
                            //     label: 'Client',
                            // },
                        ]}
                        onChange={(field) => {
                            setRole(field.value);
                            handleUpdate('role', field.value);
                        }}
                        value={role}
                        size="p-2"
                        layoutClass="sm:max-w-52"
                        className="sm:!w-fit"
                        noError={true}
                    />
                    {/* <button
                        className="app-button-fill gap-2"
                        onClick={() => handleUpdate('role')}
                    >
                        Change Role
                    </button> */}
                    <TextField
                        name="status"
                        type="select"
                        label="Change Status"
                        placeHolder="Select Status"
                        options={[
                            // { id: 'admin', label: 'Admin' },
                            {
                                id: 'unActivated',
                                label: 'Unactivated',
                            },
                            {
                                id: 'mortgageEnquiry',
                                label: 'Mortgage Enquiry',
                            },
                            {
                                id: 'mortgageCertificateSent',
                                label: 'Mortgage Certificate Sent',
                            },
                            {
                                id: 'applicationSubmitted',
                                label: 'Application Submitted',
                            },
                            {
                                id: 'valuation&Survey',
                                label: 'Valuation & Survey',
                            },
                            {
                                id: 'offerIssued',
                                label: 'Offer Issued',
                            },
                            {
                                id: 'exchangeContracts',
                                label: 'Exchange Contracts',
                            },
                        ]}
                        onChange={(field) => {
                            setProgress(field.value);
                            handleUpdate('progress', field.value);
                        }}
                        value={progress}
                        size="p-2"
                        layoutClass="sm:max-w-52"
                        className="sm:!w-fit"
                        noError={true}
                    />
                    {/* <button
                        className="app-button-fill gap-2"
                        onClick={() => handleUpdate('progress')}
                    >
                        Change Status
                    </button> */}
                </div>
            ) : (
                <></>
            )}
            <div className="flex gap-2 border-b border-gray-400 mb-5">
                {tabs.map((_tab) => (
                    <p
                        key={`tab-${generateKey()}`}
                        className={`cursor-pointer px-3 py-2 sm:px-6 sm:py-3 border-b-[3px] ${_tab.key === tab ? 'border-primary-500 text-primary-500' : 'border-transparent'}`}
                        onClick={() => {
                            setTab(_tab.key);
                        }}
                    >
                        {_tab.label}
                    </p>
                ))}
            </div>
            <Filter
                form={filterForm}
                call={(filter) =>
                    getUsersList(
                        tab !== 'all' ? `status=${tab}&${filter}` : `${filter}`
                    )
                }
                setData={setData}
            />
            <Table columns={columns} data={data} />
            <DialogView open={!!confirmation} close={handleConfirmation}>
                <div className="flex flex-col gap-2 p-5 max-w-sm w-[400px] items-center">
                    <p className="text-xl text-center font-bold mb-3">
                        Confirmation
                    </p>
                    <p className="text-center mb-2">
                        Are you sure. Do you want to change customer{' '}
                        {confirmation}?
                    </p>
                    <div className="flex gap-2 items-center">
                        <button
                            className="app-button-fill"
                            onClick={confirmCall}
                        >
                            Yes
                        </button>
                        <button
                            className="app-button-fill"
                            onClick={() => handleConfirmation()}
                        >
                            No
                        </button>
                    </div>
                </div>
            </DialogView>
        </>
    );
};
