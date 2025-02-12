import { Outlet } from 'react-router-dom';
import Header from '../components/landing/header';
import Footer from '../components/landing/footer';

const Layout = () => {
    return (
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;
