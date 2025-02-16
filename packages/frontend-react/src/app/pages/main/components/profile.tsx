import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

//
import { routes } from 'services/constants/routes';
import { UserContext } from 'src/providers/context';
import { Avatar } from 'src/app/components/avatar';
import { logout } from 'services/repository/authentication';

//
export const Profile = () => {
    const user = useContext(UserContext);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const handleOpen = () => setOpen((prev) => !prev);

    const _logout = async () => {
        await logout();
        user?.updateUser?.();
    };

    return (
        <div className="relative cursor-pointer">
            <Avatar name={user!.name!} onClick={handleOpen} />
            {open && (
                <div className="app-menu mt-2 w-44" role="menu">
                    <div
                        className="app-menu-item"
                        role="menuitem"
                        onClick={() => {
                            handleOpen();
                            navigate(routes.settings, {
                                state: {
                                    menu: 'profile',
                                },
                            });
                        }}
                    >
                        Profile
                    </div>
                    <div
                        className="app-menu-item"
                        role="menuitem"
                        onClick={() => {
                            handleOpen();
                            navigate(routes.settings, {
                                state: {
                                    menu: 'password',
                                },
                            });
                        }}
                    >
                        Change password
                    </div>
                    <div
                        className="app-menu-item"
                        role="menuitem"
                        onClick={() => {
                            handleOpen();
                            navigate(routes.settings, {
                                state: {
                                    menu: 'setting',
                                },
                            });
                        }}
                    >
                        Settings
                    </div>
                    <div
                        className="app-menu-item !text-red-500"
                        role="menuitem"
                        onClick={() => {
                            handleOpen();
                            _logout();
                        }}
                    >
                        Logout
                    </div>
                </div>
            )}
        </div>
    );
};
