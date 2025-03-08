import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

//
import { routes } from 'services/constants/routes';
import { Logo } from 'src/app/components/logo';
// import SvgIcon from 'src/app/components/svg';

//
export default () => {
    const navigate = useNavigate();
    const [showInstruction, setShowInstruction] = useState(false);

    const handleInstruction = () => setShowInstruction((prev) => !prev);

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
        <div className="flex flex-col gap-5 mt-28 items-center w-screen">
            <div className="max-w-4xl w-full h-fit app-container !p-0 overflow-hidden">
                <div className="flex flex-col gap-2 items-center justify-center p-5 bg-primary-500">
                    <Logo />
                    <p className="text-2xl font-bold text-white text-center">
                        Registration Complete
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-1">
                    <div className="max-w-4xl w-full flex flex-col gap-3 app-container">
                        <p className="text-lg font-bold flex gap-1 items-center">
                            {/* <SvgIcon
                                path="/icons/svg/app/complete.svg"
                                className="w-5 h-5 text-green-500"
                            ></SvgIcon> */}
                            Congratulations! Your account is set up.
                        </p>
                        <p>
                            You`re almost there. The final step is to upload
                            your mortgage documents.
                        </p>
                        <button
                            className="app-button-fill"
                            onClick={handleInstruction}
                        >
                            {showInstruction
                                ? 'Hide instructions'
                                : 'Show Mobile App Instructions'}
                        </button>
                        <p className="mt-3">
                            To ensure a smooth and secure process, please use
                            our mobile app to upload your mortgage documents.
                        </p>
                        {showInstruction && (
                            <div className="flex flex-col gap-2 rounded-lg p-3">
                                <p className="font-bold">
                                    How to upload documents:
                                </p>
                                <p>
                                    1. Download our mobile app from the App
                                    Store or Google Play
                                </p>
                                <p>2. Log in with your newly created account</p>
                                <p>3. Tap on the `Upload Documents` section</p>
                                <p>
                                    4. Select `Mortgage Documents` from the list
                                </p>
                                <p>
                                    5. Use your camera to scan and upload each
                                    required document
                                </p>
                                <p>6. Confirm and submit your uploads</p>
                            </div>
                        )}
                        <div className="flex justify-between gap-2">
                            <button
                                className="app-button"
                                onClick={() => navigate(routes.signIn)}
                            >
                                Close
                            </button>
                            <button className="app-button-fill">
                                Open Mobile App
                            </button>
                        </div>
                    </div>
                    <img
                        src="/images/mobile_preview.png"
                        className="max-w-80 self-center"
                    />
                </div>
            </div>
            {/* <p className="text-2xl font-bold">Mobile App Preview</p>
            <div className="border-4 border-gray-800 rounded-3xl p-4 bg-gray-100 max-w-xs mx-auto">
                <div className="bg-white rounded-xl p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold">Upload Documents</h3>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            className="lucide lucide-smartphone text-primary"
                        >
                            <rect
                                width="14"
                                height="20"
                                x="5"
                                y="2"
                                rx="2"
                                ry="2"
                            ></rect>
                            <path d="M12 18h.01"></path>
                        </svg>
                    </div>
                    <div className="space-y-2">
                        <div className="bg-gray-200 p-2 rounded">
                            Mortgage Application
                        </div>
                        <div className="bg-gray-200 p-2 rounded">
                            Proof of Income
                        </div>
                        <div className="bg-gray-200 p-2 rounded">
                            Bank Statements
                        </div>
                        <div className="bg-gray-200 p-2 rounded">
                            Property Details
                        </div>
                    </div>
                    <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 dark:focus-visible:ring-slate-300 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 w-full">
                        Start Scanning
                    </button>
                </div>
            </div> */}
        </div>
    );
};
