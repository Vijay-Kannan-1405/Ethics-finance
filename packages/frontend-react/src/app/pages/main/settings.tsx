import { useEffect, useState } from 'react';

//
import SvgIcon from 'src/app/components/svg';
import { UserInfo } from './components/userInfo';
import { ChangePassword } from './components/changePassword';
import { Setting } from './components/setting';
import { useLocation } from 'react-router-dom';

//
const navigation = [
    { label: 'Profile', key: 'profile', icon: '/icons/svg/app/user.svg' },
    {
        label: 'Change password',
        key: 'password',
        icon: '/icons/svg/app/password.svg',
    },
    // { label: 'Settings', key: 'setting', icon: '/icons/svg/app/setting.svg' },
];

export default () => {
    const [tab, setTab] = useState('profile');
    const { state } = useLocation();

    useEffect(() => {
        if (state?.menu) setTab(state.menu);
    }, [state?.menu]);

    return (
        <>
            <p className="text-2xl font-bold">Settings</p>
            <p className="text-gray-500 my-2">
                Manage your account settings and preferences.
            </p>
            <div className="border-b w-full"></div>
            <div className="flex max-sm:flex-col gap-2 w-full max-w-screen-xl min-h-[80dvh]">
                <div className="flex sm:flex-col sticky top-24 w-fit max-sm:self-center sm:min-w-[270px] sm:h-[85dvh] overflow-hidden">
                    {navigation.map((_tab) => (
                        <div
                            key={_tab.label}
                            className={`cursor-pointer text-lg capitalize p-2 sm:px-6 flex items-center gap-2 ${
                                _tab.label === tab
                                    ? 'text-primary-600 dark:bg-white dark:text-black'
                                    : 'hover:bg-gray-200 dark:hover:bg-gray-500'
                            }`}
                            onClick={() => {
                                setTab(_tab.key);
                            }}
                        >
                            <SvgIcon
                                path={_tab.icon}
                                className="w-6 h-6 sm:hidden"
                            />
                            {_tab.key === tab && (
                                <span className="h-1 sm:w-1 max-sm:rounded-t-lg sm:rounded-r-lg bg-primary-500 w-8 sm:h-10 absolute max-sm:-mb-11 -ml-1 sm:-ml-6"></span>
                            )}
                            <p className="max-sm:hidden text-[16px]">
                                {_tab.label}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col gap-4 px-2 py-8 sm:p-8 w-full">
                    {
                        {
                            profile: <UserInfo />,
                            password: <ChangePassword />,
                            setting: <Setting />,
                        }[tab.toLowerCase()]
                    }
                </div>
            </div>
        </>
    );
};
