import { useEffect, useState } from 'react';

//
import { getUsersList, IUserDetail } from 'services/repository/management';
import { Avatar } from 'src/app/components/avatar';

//
export default () => {
    const [data, setData] = useState<IUserDetail[]>([]);

    useEffect(() => {
        getUsersList(``).then(setData);
    }, []);

    return (
        <div className="flex w-full">
            <div className="flex flex-col">
                <p className="text">Customer Messages</p>
                {data.map((user) => (
                    <div
                        key={user.userId}
                        className="flex gap-3 items-center w-fit"
                    >
                        <Avatar name={user.name} />
                        <div className="flex flex-col gap-1">
                            <p className="whitespace-nowrap truncate text-sm">
                                {user.name}
                            </p>
                            <p className="whitespace-nowrap text-sm text-gray-500 truncate">
                                {user.name}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
