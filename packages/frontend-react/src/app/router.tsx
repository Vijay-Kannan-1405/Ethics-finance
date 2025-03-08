import { lazy, ReactNode, useContext } from 'react';
import { Navigate, useRoutes } from 'react-router-dom';

//
import { routes } from 'services/constants/routes';
import { UserContext } from 'src/providers/context';
import { CommonPage } from 'src/app/components/page';
import { Loading } from 'src/app/components/loading';

//
const Private = ({
    protect,
    children,
}: {
    children: ReactNode;
    protect?: boolean;
}) => {
    const user = useContext(UserContext);

    if (user?.loading) return <Loading />;

    if (
        user?.role === 'user' ||
        (user?.userId &&
            user?.role !== 'admin' &&
            user?.idVerified !== 'verified')
    )
        return <Navigate to={routes.registerComplete} />;

    if (
        (Boolean(user?.signedIn) && protect) ||
        (Boolean(!user?.signedIn) && !protect)
    ) {
        return <>{children}</>;
    }

    return (
        <Navigate to={user?.signedIn ? routes.app : import.meta.env.BASE_URL} />
    );
};

//
const Layout = lazy(() => import('src/app/pages/layout'));
// const MainPage = lazy(() => import('src/app/pages/main'));
const SignInPage = lazy(() => import('src/app/pages/authentication/signIn'));
const SignUpPage = lazy(() => import('src/app/pages/authentication/signUp'));
const RegistrationCompletePage = lazy(
    () => import('src/app/pages/authentication/registrationComplete')
);
const ForgotPasswordPage = lazy(
    () => import('src/app/pages/authentication/forgotPassword')
);
const ResetPasswordPage = lazy(
    () => import('src/app/pages/authentication/resetPassword')
);
const VerificationPage = lazy(
    () => import('src/app/pages/authentication/verification')
);
const HomePage = lazy(() => import('src/app/pages/landing/home'));
const ResdentialPage = lazy(() => import('src/app/pages/landing/residential'));
const ProductTransferPage = lazy(
    () => import('src/app/pages/landing/producttransfer')
);
const CommercialPage = lazy(() => import('src/app/pages/landing/commercial'));
const ProtectionPage = lazy(() => import('src/app/pages/landing/protection'));
const ContactPage = lazy(() => import('src/app/pages/landing/contact'));
const PrivacyPolicyPage = lazy(
    () => import('src/app/pages/landing/privacypolicy')
);
const TermsAndConditions = lazy(
    () => import('src/app/pages/landing/termsandconditions')
);

//
const MainLayout = lazy(() => import('src/app/pages/main/layout'));
const DashboardPage = lazy(() => import('src/app/pages/main/dashboard'));
const ClientsPage = lazy(() => import('src/app/pages/main/clients'));
const MessagesPage = lazy(() => import('src/app/pages/main/messages'));
const IntroducerPage = lazy(() => import('src/app/pages/main/introducer'));
const CaseWorkerPage = lazy(() => import('src/app/pages/main/caseWorker'));
const SettingsPage = lazy(() => import('src/app/pages/main/settings'));
const UserDetailPage = lazy(() => import('src/app/pages/main/userDetail'));
const UserVerificationPage = lazy(
    () => import('src/app/pages/main/userVerification')
);
const CreateMortgagePage = lazy(
    () => import('src/app/pages/main/createMortgage')
);
const NotificationPage = lazy(() => import('src/app/pages/main/notifications'));

//
const Router = () =>
    useRoutes([
        {
            path: routes.signIn,
            element: (
                <Private>
                    <SignInPage />
                </Private>
            ),
        },
        {
            path: routes.signUp,
            element: <SignUpPage />,
        },
        {
            path: routes.registerComplete,
            element: <RegistrationCompletePage />,
        },
        // {
        //     path: routes.user,
        //     element: <UserPage />,
        // },
        {
            path: routes.forgotPassword,
            element: (
                <Private>
                    <ForgotPasswordPage />
                </Private>
            ),
        },
        {
            path: routes.resetPassword,
            element: (
                <Private>
                    <ResetPasswordPage />
                </Private>
            ),
        },
        {
            path: routes.verify,
            element: (
                <Private>
                    <VerificationPage />
                </Private>
            ),
        },
        {
            path: routes.app,
            element: (
                <Private protect>
                    <MainLayout />
                </Private>
            ),
            children: [
                {
                    path: '',
                    element: <Navigate to={routes.dashboard} />,
                },
                {
                    path: routes.dashboard,
                    element: <DashboardPage />,
                },
                {
                    path: routes.clients,
                    element: <ClientsPage />,
                },
                {
                    path: routes.messages,
                    element: <MessagesPage />,
                },
                {
                    path: routes.introducer,
                    element: <IntroducerPage />,
                },
                {
                    path: routes.caseWorker,
                    element: <CaseWorkerPage />,
                },
                {
                    path: routes.settings,
                    element: <SettingsPage />,
                },
                {
                    path: routes.userDetail,
                    element: <UserDetailPage />,
                },
                {
                    path: routes.userVerification,
                    element: <UserVerificationPage />,
                },
                {
                    path: routes.createMortgage,
                    element: <CreateMortgagePage />,
                },
                {
                    path: routes.notification,
                    element: <NotificationPage />,
                },
            ],
        },
        {
            path: routes.root,
            element: <Layout />,
            children: [
                {
                    path: routes.root,
                    element: <HomePage />,
                },
                // {
                //     path: routes.home,
                //     element: <HomePage />,
                // },
                {
                    path: routes.residential,
                    element: <ResdentialPage />,
                },
                {
                    path: routes.producttransfer,
                    element: <ProductTransferPage />,
                },
                {
                    path: routes.commercial,
                    element: <CommercialPage />,
                },
                {
                    path: routes.protections,
                    element: <ProtectionPage />,
                },
                {
                    path: routes.contact,
                    element: <ContactPage />,
                },
                {
                    path: routes.privacypolicy,
                    element: <PrivacyPolicyPage />,
                },
                {
                    path: routes.termsandconditions,
                    element: <TermsAndConditions />,
                },
            ],
        },
        {
            path: '*',
            element: <CommonPage content="404 Page Not Found" />,
        },
    ]);

export default Router;
