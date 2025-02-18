import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

//
import { emailRegex } from 'services/constants/regex';
import { routes } from 'services/constants/routes';
import { login } from 'services/repository/authentication';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';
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

    return (
        <div className="flex flex-col items-center justify-center h-screen w-screen">
            <div className="max-w-sm w-full flex flex-col gap-3 app-container">
                <p className="text-4xl font-bold text-center text-primary-500">
                    Welcome back
                </p>
                <p className="text-gray-400 text-center mb-5">
                    Sign in to your account to continue
                </p>
                <FormBuilder
                    form={form}
                    call={call}
                    buttonText="Sign In"
                    buttonClass="self-end ml-auto app-button-fill"
                    layoutClass="gap-1"
                    formBottom={
                        <>
                            <a
                                onClick={() => navigate(routes.forgotPassword)}
                                className="text-md text-primary-500 hover:text-current cursor-pointer"
                            >
                                Forgot password?
                            </a>
                            <button
                                className="app-button-fill ml-auto !w-full my-3"
                                data-testid="SUBMIT"
                                type="submit"
                            >
                                Sign in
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
    );
};
