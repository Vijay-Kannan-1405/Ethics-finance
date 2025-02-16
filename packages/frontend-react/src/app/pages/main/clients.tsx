import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

//
import { routes } from 'services/constants/routes';
import { getUsersList, IUserDetail } from 'services/repository/management';
import { generateKey } from 'services/repository/utils';
import { Avatar } from 'src/app/components/avatar';
import { Filter } from 'src/app/components/filter';
import { IFormField } from 'src/app/components/form/form.types';
import { StatusTag } from 'src/app/components/statusTag';
import SvgIcon from 'src/app/components/svg';
import { ITable, Table } from 'src/app/components/table';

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
            { id: 'verified', label: 'Verified' },
            { id: 'pending', label: 'Pending' },
        ],
        noError: true,
    },
} as Record<string, IFormField>;

export default () => {
    const navigate = useNavigate();
    const [data, setData] = useState<IUserDetail[]>([]);
    const [tab, setTab] = useState('all');

    const tabs = [
        { label: 'All clients', key: 'all' },
        { label: 'Applications in progress', key: 'inprogress' },
        { label: 'Completed Mortgages', key: 'completed' },
    ];

    const columns: ITable['columns'] = [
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
                    className="app-button !rounded-full !text-xs !py-1"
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

    return (
        <>
            <p className="text-2xl font-bold">Clients</p>
            <p className="text-gray-500 my-2">
                Manage and view all mortgage client details
            </p>
            <div className="flex gap-2 border-b border-gray-400 mb-5">
                {tabs.map((_tab) => (
                    <p
                        key={`tab-${generateKey()}`}
                        className={`cursor-pointer px-6 py-3 border-b-[3px] ${_tab.key === tab ? 'border-primary-400 text-primary-400' : 'border-transparent'}`}
                        onClick={() => {
                            setTab(_tab.key);
                        }}
                    >
                        {_tab.label}
                    </p>
                ))}
            </div>
            <div className="flex gap-2 mb-4 max-sm:flex-col items-center">
                <Filter
                    form={filterForm}
                    call={getUsersList}
                    setData={setData}
                />
                <button
                    className="app-button-fill gap-2"
                    onClick={() => navigate(routes.signUp)}
                >
                    <SvgIcon
                        path="/icons/svg/app/add.svg"
                        className="w-3 h-3"
                    />
                    Add New Client
                </button>
            </div>
            <Table columns={columns} data={data} />
        </>
    );
};
