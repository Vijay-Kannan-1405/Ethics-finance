import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useLayoutEffect } from 'react';

//
import { Sidebar } from './components/sidebar';
import { Profile } from './components/profile';
import SvgIcon from 'src/app/components/svg';
import { routes } from 'services/constants/routes';

//
export default () => {
    const navigate = useNavigate();
    const { pathname, search } = useLocation();

    useEffect(() => {
        document.documentElement.style.setProperty(
            '--scale-factor',
            window.devicePixelRatio.toString()
        );
        if (window.devicePixelRatio >= 1 && window.innerWidth > 768) {
            const scale = 1 / window.devicePixelRatio;
            document.body.style.zoom = `${scale}`;
        }
    }, []);

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname, search]);

    return (
        <div className="flex w-screen">
            <Sidebar />
            <div className="flex-1 flex-col gap-2 h-screen relative overflow-y-auto no-scrollbar">
                <div className="flex gap-2 justify-end w-full p-2 px-4 sticky top-0 bg-white shadow-sm z-10">
                    <button
                        className="p-2"
                        onClick={() => navigate(routes.notification)}
                    >
                        <SvgIcon
                            path="/icons/svg/app/notification.svg"
                            className="w-6 h-6"
                        />
                    </button>
                    <Profile />
                </div>
                <div className="flex flex-col gap-2 py-2 p-4 max-sm:px-2">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};
