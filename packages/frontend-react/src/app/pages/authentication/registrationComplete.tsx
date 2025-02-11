import { useNavigate } from 'react-router-dom';
import { routes } from 'services/constants/routes';

//
import SvgIcon from 'src/app/components/svg';

//
export default () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-5 items-center justify-center h-screen w-screen">
            <p className="text-3xl font-bold">Registration Complete</p>
            <div className="max-w-2xl w-full flex flex-col gap-3 app-container">
                <p className="text-lg font-bold flex gap-1 items-center">
                    <SvgIcon
                        path="/icons/svg/app/complete.svg"
                        className="w-5 h-5 text-green-500"
                    ></SvgIcon>
                    Congratulations! Your account is set up.
                </p>
                <p className="text-sm text-gray-400">
                    You`re almost there. The final step is to upload your
                    mortgage documents.
                </p>
                <p className="mt-3">
                    To ensure a smooth and secure process, please use our mobile
                    app to upload your mortgage documents.
                </p>
                <button className="app-button-fill">
                    Show Mobile App Instructions
                </button>
                <div className="flex justify-between gap-2">
                    <button
                        className="app-button"
                        onClick={() => navigate(routes.signIn)}
                    >
                        Close
                    </button>
                    <button className="app-button-fill">Open Mobile App</button>
                </div>
            </div>
            <p className="text-2xl font-bold">Mobile App Preview</p>
        </div>
    );
};
