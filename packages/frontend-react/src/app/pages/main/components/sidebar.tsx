import { useContext, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from 'services/constants/routes';

//
import SvgIcon from 'src/app/components/svg';
import { UserContext } from 'src/providers/context';

//
export const Sidebar = () => {
    const user = useContext(UserContext);
    const navigate = useNavigate();
    const { pathname } = useLocation();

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
            {
                label: 'Settings',
                path: routes.settings,
                icon: '/icons/svg/app/setting.svg',
            },
        ],
        [user?.role]
    );

    return (
        <div className="flex flex-col bg-primary-500 h-dvh p-3 py-5">
            <p className="text-2xl text-center font-bold mb-6 text-white">
                MortgageAdvisor
            </p>
            {navigation.map((menu) => (
                <div
                    className={`flex gap-2 items-center p-3 px-4 rounded-md min-w-56 cursor-pointer text-white ${pathname === menu.path ? ' bg-gradient-to-r from-50% from-primary-300 to-primary-200 text-opacity-100' : 'text-opacity-80'}`}
                    onClick={() => navigate(menu.path)}
                >
                    <SvgIcon path={menu.icon} className="w-5 h-5" />
                    {menu.label}
                </div>
            ))}
        </div>
    );
};
