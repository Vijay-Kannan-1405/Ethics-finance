import SvgIcon from 'src/app/components/svg';

//
export const InfoCard = ({
    label,
    value = 0,
    subTitle,
    color,
    icon,
}: {
    label: string;
    value?: number;
    subTitle?: string;
    color?: string;
    icon?: string;
}) => {
    return (
        <div className="flex flex-col gap-3  items-start justify-center bg-white border p-3 sm:p-7 rounded-lg relative overflow-hidden min-w-44 w-full shadow-sm">
            <p className="text-sm flex gap-2 items-start">
                {icon && (
                    <SvgIcon
                        path={icon}
                        className={`mt-[1px] w-5 h-5 ${color}`}
                    />
                )}{' '}
                {label}
            </p>
            <p className="text-4xl font-bold mt-auto">{value}</p>
            {subTitle ? <p className="text-sm">{subTitle}</p> : <></>}
            {/* <span
                className={`${color} w-full h-1 absolute bottom-0 left-0`}
            ></span> */}
        </div>
    );
};
