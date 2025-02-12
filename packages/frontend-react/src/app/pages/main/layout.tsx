import { Outlet } from 'react-router-dom';

//
import { Sidebar } from './components/sidebar';

//
export default () => {
    return (
        <div className="flex gap-2">
            <Sidebar />
            <Outlet />
        </div>
    );
};
