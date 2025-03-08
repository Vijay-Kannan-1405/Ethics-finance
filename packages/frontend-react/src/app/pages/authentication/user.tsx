import { useEffect } from 'react';
import SvgIcon from 'src/app/components/svg';

export default () => {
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
    return (
        <div className="flex flex-col gap-5 items-center justify-center h-screen w-screen">
            <p className="text-3xl font-bold">Registration Complete</p>
            <div className="max-w-2xl w-full flex flex-col gap-3 app-container">
                <p className="text-lg font-bold flex gap-1 items-center">
                    <SvgIcon
                        path="/icons/svg/app/complete.svg"
                        className="w-5 h-5 text-green-500"
                    />
                    Your account has been successfully created!
                </p>
                <p className="text-sm text-gray-400">
                    To proceed, please download our mobile app to securely
                    upload your mortgage documents.
                </p>
                <p className="mt-3">
                    Using the mobile app ensures a smooth, fast, and secure
                    document submission process.
                </p>
                <button className="app-button-fill self-center">
                    Download Mobile App
                </button>
            </div>
        </div>
    );
};
