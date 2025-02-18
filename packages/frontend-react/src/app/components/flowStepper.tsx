import SvgIcon from './svg';

export const FlowStepper = ({
    steps,
    step,
}: {
    steps: { label: string; icon: string }[];
    step: number;
}) => {
    return (
        <ol className="flex my-3 items-center w-full max-w-screen-sm self-center text-xs sm:text-base">
            {steps.map((status, index) => (
                <li
                    className={
                        index + 1 === steps.length
                            ? `flex relative`
                            : `flex relative w-full after:content-[''] after:w-full after:border-b-4 after:h-1 after:inline-block after:absolute lg:after:top-6 after:top-5 after:left-8 ${index < step ? 'after:border-primary-500 text-white' : ''}`
                    }
                >
                    <div className="block whitespace-nowrap z-10 capitalize">
                        <span
                            className={`w-12 h-12 border p-1 sm:p-1.5 rounded-full flex justify-center items-center mx-auto mb-3 text-sm lg:w-12 lg:h-12 bg-gray-50 ${index === step ? ' border-primary-500 text-primary-500' : index <= step ? 'border-primary-500 !bg-primary-500 text-white' : ''}`}
                        >
                            <SvgIcon path={status.icon} className="w-6 h-6" />
                        </span>
                        {status.label}
                    </div>
                </li>
            ))}
        </ol>
    );
};
