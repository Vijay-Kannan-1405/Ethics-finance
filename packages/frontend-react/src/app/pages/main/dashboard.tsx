import { InfoCard } from './components/infoCard';

//
const information = [
    {
        label: 'Referrals',
        value: 12,
        subTitle: '+2 from last month',
        color: 'bg-blue-500',
    },
    {
        label: 'Mortgage Inquiries',
        value: 45,
        subTitle: '+5 from last month',
        color: 'bg-purple-500',
    },
    {
        label: 'Mortgage Certificates',
        value: 24,
        subTitle: '+3 from last month',
        color: 'bg-green-500',
    },
    {
        label: 'Applications Submitted',
        value: 18,
        subTitle: '+1 from last month',
        color: 'bg-orange-500',
    },
    {
        label: 'Offer Issues',
        value: 8,
        subTitle: '0 from last month',
        color: 'bg-red-500',
    },
];

export default () => {
    return (
        <>
            <p className="text-2xl font-bold">Dashboard</p>
            <p className="text-gray-500">
                Track and manage mortgage applications across all stages
            </p>
            <div className="overflow-x-auto w-full no-scrollbar">
                <div className="flex gap-4">
                    {information.map((info) => (
                        <InfoCard
                            label={info.label}
                            value={info.value}
                            subTitle={info.subTitle}
                            color={info.color}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};
