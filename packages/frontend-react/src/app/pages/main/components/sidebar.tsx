import { useContext, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from 'services/constants/routes';
import { generateKey } from 'services/repository/utils';

//
import SvgIcon from 'src/app/components/svg';
import { UserContext } from 'src/providers/context';

//
export const Sidebar = () => {
    const user = useContext(UserContext);
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [minimize, setMinimize] = useState(false);

    const navigation = useMemo(
        () => [
            {
                label: 'Dashboard',
                path: routes.dashboard,
                icon: '/icons/svg/app/dashboard.svg',
            },
            {
                label: 'Clients',
                path: routes.clients,
                icon: '/icons/svg/app/users.svg',
            },
            {
                label: 'Messages',
                path: routes.messages,
                icon: '/icons/svg/app/message.svg',
            },
            ...(user?.role === 'admin'
                ? [
                      {
                          label: 'Introducer',
                          path: routes.introducer,
                          icon: '/icons/svg/app/introducer.svg',
                      },
                      {
                          label: 'Case worker',
                          path: routes.caseWorker,
                          icon: '/icons/svg/app/user.svg',
                      },
                  ]
                : []),
            {
                label: 'Settings',
                path: routes.settings,
                icon: '/icons/svg/app/setting.svg',
            },
        ],
        [user?.role]
    );

    const handleMinimize = () => setMinimize((prev) => !prev);

    return (
        <div
            className={`flex flex-col bg-primary-500 h-screen w-fit p-3 ${minimize ? 'px-1.5' : ''}`}
        >
            <div
                className={`flex gap-2 items-center rounded-md cursor-pointer text-white text-2xl font-bold truncate py-3 mb-4 ${minimize ? 'px-4' : 'px-3.5'}`}
            >
                <button onClick={handleMinimize}>
                    <SvgIcon
                        path="/icons/svg/app/arrow-down.svg"
                        className={`w-5 h-5 ${minimize ? '-rotate-90' : 'rotate-90'}`}
                    />
                </button>
                <p onClick={() => navigate(routes.root)}>
                    {minimize ? '' : 'MortgageAdvisor'}
                </p>
            </div>
            {navigation.map((menu) => (
                <div
                    key={`nav-${generateKey()}`}
                    className={`flex gap-2 items-center py-3 px-4 rounded-md cursor-pointer text-white truncate ${pathname === menu.path ? 'bg-yellow-500 text-opacity-100 !text-current' : 'text-opacity-80'}`}
                    onClick={() => navigate(menu.path)}
                >
                    <SvgIcon path={menu.icon} className="w-5 h-5" />
                    {minimize ? '' : menu.label}
                </div>
            ))}
        </div>
    );
};
