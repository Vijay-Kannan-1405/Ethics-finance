import { Outlet } from 'react-router-dom';

//
import { Sidebar } from './components/sidebar';
import { Profile } from './components/profile';

//
export default () => {
    return (
        <div className="flex w-screen">
            <Sidebar />
            <div className="flex-1 flex-col gap-2 h-screen relative overflow-y-auto no-scrollbar">
                <div className="flex gap-2 justify-end w-full p-2 px-4 sticky top-0 bg-white shadow-sm z-10">
                    <Profile />
                </div>
                <div className="flex flex-col gap-2 py-2 p-4 max-sm:px-2">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};
