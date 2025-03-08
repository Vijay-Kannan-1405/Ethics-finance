import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { emailRegex } from 'services/constants/regex';
import { routes } from 'services/constants/routes';
import { requestResetPassword } from 'services/repository/authentication';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';

//
const form = {
    email: {
        label: 'Email',
        placeHolder: 'Enter your email',
        type: 'text',
        required: true,
        value: '',
        requiredLabel: 'Please enter your email',
        validations: [
            {
                type: 'regex',
                validate: emailRegex,
                message: 'Invalid email',
            },
        ],
    },
} as Record<string, IFormField>;

export default () => {
    const navigate = useNavigate();

    const call = async (payload: ILargeRecord) => {
        const res = await requestResetPassword(payload.email);
        return !res.error;
    };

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
            <div className="max-w-sm w-full flex flex-col gap-3 app-container">
                <p className="text-4xl font-bold text-center text-primary-500 mb-5">
                    Forgot Password
                </p>
                <FormBuilder
                    form={form}
                    call={call}
                    buttonText="Request reset password link"
                    buttonClass="app-button-fill !w-full"
                    layoutClass="gap-1"
                />
                <div className="w-full border-t"></div>
                <p
                    className="text-center text-sm text-gray-400 hover:text-current cursor-pointer"
                    onClick={() => navigate(routes.signIn)}
                >
                    Back to login
                </p>
            </div>
        </div>
    );
};
