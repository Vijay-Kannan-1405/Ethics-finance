import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';

//
import { ping } from 'services/libraries/socket';
import { ErrorBoundaryProvider } from 'src/providers/errorBoundary';
import { UserProvider } from 'src/providers/userContext';
import { ToastProvider } from 'src/providers/toast';
import RouteMain from 'src/app/router';
import { SocketProvider } from 'src/providers/socketContext';

//
function App() {
    useEffect(() => {
        // document.getElementsByTagName('title')[0]!.innerText =
        //     import.meta.env.VITE_APP_NAME;

        // document.documentElement.style.setProperty(
        //     '--scale-factor',
        //     window.devicePixelRatio.toString()
        // );
        // if (window.devicePixelRatio >= 1 && window.innerWidth > 768) {
        //     const scale = 1 / window.devicePixelRatio;
        //     document.body.style.zoom = `${scale}`;
        // }

        let count = 0;
        const timer = setInterval(() => {
            ping(count);
            count++;
        }, 10000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <BrowserRouter>
            <ErrorBoundaryProvider>
                <ToastProvider>
                    <UserProvider>
                        <SocketProvider>
                            <RouteMain />
                        </SocketProvider>
                    </UserProvider>
                </ToastProvider>
            </ErrorBoundaryProvider>
        </BrowserRouter>
    );
}

export default App;
