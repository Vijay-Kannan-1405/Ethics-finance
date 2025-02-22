export const InfoCard = ({
    label,
    value = 0,
    subTitle,
    // color,
}: {
    label: string;
    value?: number;
    subTitle?: string;
    // color?: string;
}) => {
    return (
        <div className="flex flex-col gap-3  items-start justify-center bg-primary-50 border p-3 sm:p-7 rounded-lg relative overflow-hidden min-w-44 w-full shadow-sm">
            <p className="text-sm">{label}</p>
            <p className="text-4xl font-bold">{value}</p>
            {subTitle ? <p className="text-sm">{subTitle}</p> : <></>}
            {/* <span
                className={`${color} w-full h-1 absolute bottom-0 left-0`}
            ></span> */}
        </div>
    );
};
