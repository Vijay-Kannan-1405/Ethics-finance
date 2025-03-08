import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/landing/header';
import Footer from '../components/landing/footer';
import ChatBot from './main/chatBot';

const Layout = () => {
    const { pathname, search } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname, search]);

    return (
        <div>
            <ChatBot />
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;
