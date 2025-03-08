import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

//
import { emailRegex } from 'services/constants/regex';
import { routes } from 'services/constants/routes';
import { login } from 'services/repository/authentication';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';
import { Logo } from 'src/app/components/logo';
import { UserContext } from 'src/providers/context';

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
    password: {
        label: 'Password',
        placeHolder: 'Enter your password',
        type: 'password',
        required: true,
        value: '',
        requiredLabel: 'Please enter your password',
    },
} as Record<string, IFormField>;

export default () => {
    const navigate = useNavigate();
    const user = useContext(UserContext);

    //
    const call = async (payload: ILargeRecord) => {
        const res = await login(payload);
        if (!res.error) {
            user?.updateUser?.();
            setTimeout(() => {
                navigate(routes.app);
            }, 500);
        }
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
        <div className="flex flex-col items-center justify-center h-screen w-screen">
            <div className="max-w-lg w-full  app-container !p-0 overflow-hidden">
                <div className="flex flex-col gap-2 items-center justify-center p-5 bg-primary-500">
                    <Logo />
                    <p className="text-2xl text-logo-500 text-center uppercase">
                        {import.meta.env.VITE_APP_NAME}
                    </p>
                </div>
                <div className="flex flex-col gap-2 app-container">
                    <p className="text-2xl font-bold text-center text-primary-500">
                        Welcome back
                    </p>
                    <p className="text-gray-400 text-center mb-3">
                        Sign in to your account to continue
                    </p>
                    <FormBuilder
                        form={form}
                        call={call}
                        buttonText="Sign In"
                        buttonClass="self-end ml-auto app-button-fill mb-0"
                        layoutClass="gap-1"
                        formBottom={
                            <>
                                <a
                                    onClick={() =>
                                        navigate(routes.forgotPassword)
                                    }
                                    className="text-md text-primary-500 hover:text-current cursor-pointer ml-auto"
                                >
                                    Forgot password?
                                </a>
                                <button
                                    className="app-button-fill ml-auto !w-full my-3"
                                    data-testid="SUBMIT"
                                    type="submit"
                                >
                                    Sign In
                                </button>
                            </>
                        }
                    />
                    <div className="w-full border-t"></div>
                    <p className="flex flex-row justify-center gap-1 text-sm">
                        Don't have an account?
                        <span
                            onClick={() => navigate(routes.signUp)}
                            className="text-gray-400 hover:text-current cursor-pointer"
                        >
                            Sign up
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};
