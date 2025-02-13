//
import SvgIcon from 'src/app/components/svg';

//
export const Setting = () => {
    return (
        <>
            <p className="text-lg font-bold flex items-center gap-2 border-b pb-4">
                <SvgIcon
                    path="/icons/svg/app/setting.svg"
                    className="w-5 h-5"
                />{' '}
                Settings
            </p>
        </>
    );
};
