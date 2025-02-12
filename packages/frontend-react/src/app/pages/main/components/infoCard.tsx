export const InfoCard = ({
    label,
    value,
    subTitle,
    color,
}: {
    label: string;
    value: number;
    subTitle?: string;
    color?: string;
}) => {
    return (
        <div className="flex flex-col gap-3  items-start justify-center border p-5 rounded-lg relative overflow-hidden min-w-44 shadow-sm">
            <p className="text-gray-500 text-sm">{label}</p>
            <p className="text-4xl font-bold">{value}</p>
            {subTitle ? (
                <p className="text-gray-500 text-sm">{subTitle}</p>
            ) : (
                <></>
            )}
            <span
                className={`${color} w-full h-1 absolute bottom-0 left-0`}
            ></span>
        </div>
    );
};
