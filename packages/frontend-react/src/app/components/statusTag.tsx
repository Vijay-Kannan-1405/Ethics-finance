import SvgIcon from './svg';

//
export const StatusTag = ({ status }: { status: string }) => {
    return status === 'pending' ? (
        <span className="text-xs w-fit text-yellow-700 bg-yellow-100 p-1.5 px-3 rounded-full capitalize flex items-center gap-1">
            <SvgIcon path="/icons/svg/app/clock.svg" className="w-3 h-3" />
            Pending
        </span>
    ) : status === 'underReview' ? (
        <span className="text-xs w-fit text-orange-700 bg-orange-100 p-1.5 px-3 rounded-full capitalize flex items-center gap-1">
            <SvgIcon path="/icons/svg/app/clock.svg" className="w-3 h-3" />
            Under Review
        </span>
    ) : status === 'approved' ? (
        <span className="text-xs w-fit text-green-700 bg-green-200 p-1.5 px-3 rounded-full capitalize flex items-center gap-1">
            <SvgIcon path="/icons/svg/app/check.svg" className="w-3 h-3" />
            Approved
        </span>
    ) : status === 'rejected' ? (
        <span className="text-xs w-fit text-white bg-red-500 p-1.5 px-3 rounded-full capitalize flex items-center gap-1">
            <SvgIcon path="/icons/svg/app/reject.svg" className="w-3 h-3" />
            Rejected
        </span>
    ) : status === 'verified' ? (
        <span className="text-xs w-fit text-green-700 bg-green-200 p-1.5 px-3 rounded-full capitalize flex items-center gap-1">
            <SvgIcon path="/icons/svg/app/check.svg" className="w-3 h-3" />
            Verified
        </span>
    ) : (
        <>{status}</>
    );
};
