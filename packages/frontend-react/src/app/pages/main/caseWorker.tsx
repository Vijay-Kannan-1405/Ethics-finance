import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { routes } from 'services/constants/routes';

//
import { getUsersList } from 'services/repository/management';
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
    const [data, setData] = useState<ILargeRecord[]>([]);

    const columns: ITable['columns'] = [
        {
            field: 'userIdVisible',
            header: 'ID',
            cellClass: 'max-w-16 truncate',
        },
        {
            field: 'name',
            header: 'Name',
        },
        {
            field: 'email',
            header: 'Email',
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

    return (
        <>
            <p className="text-2xl font-bold">Case workers</p>
            <p className="text-gray-500 my-2">
                Manage and view all case workers
            </p>
            <div className="flex gap-2 mb-4 max-sm:flex-col items-center">
                <Filter
                    form={filterForm}
                    call={(filter) => getUsersList(`role=caseWorker&${filter}`)}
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
                    Add case worker
                </button>
            </div>
            <Table columns={columns} data={data} />
        </>
    );
};
