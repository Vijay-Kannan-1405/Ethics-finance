import { useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApexCharts from 'react-apexcharts';

//
import { routes } from 'services/constants/routes';
import { InfoCard } from './components/infoCard';
import {
    formatLabel,
    generateKey,
    getFriendlyTimestamp,
} from 'services/repository/utils';
import {
    getDashboardStats,
    IDashboardData,
} from 'services/repository/management';
import { UserContext } from 'src/providers/context';
import { Loading } from 'src/app/components/loading';

//
export default () => {
    const user = useContext(UserContext);
    const [data, setData] = useState<IDashboardData>();
    const navigate = useNavigate();

    const information = useMemo(
        () => [
            {
                label: 'Referrals',
                value: data?.infoCards?.referrals,
                subTitle: '+2 from last month',
                color: 'text-emerald-500',
                icon: '/icons/svg/new/referrals.svg',
            },
            {
                label: 'Mortgage Enquiries',
                value: data?.infoCards?.mortgageEnquiries,
                subTitle: '+5 from last month',
                color: 'text-yellow-600',
                icon: '/icons/svg/new/mortgage.svg',
            },
            {
                label: 'Mortgage Certificates',
                value: data?.infoCards?.mortgageCertificates,
                subTitle: '+3 from last month',
                color: 'text-green-600',
                icon: '/icons/svg/new/certificates.svg',
            },
            {
                label: 'Applications Submitted',
                value: data?.infoCards?.applicationsSubmitted,
                subTitle: '+1 from last month',
                color: 'text-blue-600',
                icon: '/icons/svg/new/application.svg',
            },
            {
                label: 'Offer Issued',
                value: data?.infoCards?.offerIssued,
                subTitle: '0 from last month',
                color: 'text-red-600',
                icon: '/icons/svg/new/offers.svg',
            },
            {
                label: 'Completed Cases',
                value: data?.infoCards?.completedCases,
                subTitle: '0 from last month',
                color: 'text-green-500',
                icon: '/icons/svg/new/completedCases.svg',
            },
            {
                label: 'Mortgage Renewals',
                value: data?.infoCards?.mortgageRenewals,
                subTitle: '0 from last month',
                color: 'text-purple-600',
                icon: '/icons/svg/new/mortgage.svg',
            },
        ],
        [data?.infoCards]
    );

    const chartOptions = useMemo(
        () =>
            ({
                chart: { type: 'bar', height: 250, toolbar: { show: false } },
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: '55%',
                        endingShape: 'rounded',
                    },
                },
                dataLabels: { enabled: false },
                xaxis: {
                    categories:
                        data?.chartData?.caseCompletionRate?.map(
                            (month) => month.month
                        ) || [], // Months as X-axis
                    title: { text: 'Months' },
                    labels: { rotate: -45, style: { fontSize: '12px' } },
                },
                yaxis: { title: { text: 'Number of Cases' }, min: 0 },
                colors: [
                    '#3B82F6', // mortgageEnquiry
                    '#8B5CF6', // mortgageCertificateSent
                    '#10B981', // applicationSubmitted
                    '#F59E0B', // valuation&Survey
                    '#EF4444', // offerIssued
                    '#FF6B6B', // exchangeContracts (adjusted for 6 stages)
                ],
                legend: {
                    position: 'top',
                    horizontalAlign: 'center',
                },
            }) as ILargeRecord,
        [data?.chartData?.caseCompletionRate]
    );

    const chartSeries = useMemo(() => {
        if (!data?.chartData?.caseCompletionRate) return [];

        // Get all unique stages across all months
        const allStages = Array.from(
            new Set(
                data.chartData.caseCompletionRate.flatMap((month) =>
                    month.labels.filter(Boolean)
                )
            )
        ).sort((a, b) => {
            const order = [
                'mortgageEnquiry',
                'mortgageCertificateSent',
                'applicationSubmitted',
                'valuation&Survey',
                'offerIssued',
                'exchangeContracts',
            ];
            return order.indexOf(a) - order.indexOf(b);
        });

        // Create series for each stage
        return allStages.map((stage) => ({
            name: formatLabel(stage),
            data: data.chartData.caseCompletionRate.map((month) => {
                const index = month.labels.indexOf(stage);
                return index !== -1 ? month.values[index] || 0 : 0;
            }),
        }));
    }, [data?.chartData?.caseCompletionRate]);

    const mortgageChartOptions = useMemo(
        () =>
            ({
                chart: {
                    type: 'pie', // Use 'donut' for a donut chart
                    height: 250,
                    toolbar: { show: false },
                },
                labels:
                    data?.mortgageChart?.mortgageTypeDistribution?.labels?.map(
                        formatLabel
                    ) || [], // Mortgage types
                colors: [
                    '#3B82F6', // residential
                    '#8B5CF6', // investment
                    '#10B981', // commercial
                    '#F59E0B', // business (if present)
                ],
                legend: {
                    position: 'bottom', // Show legend below the chart
                    horizontalAlign: 'center',
                },
                dataLabels: {
                    enabled: true,
                    formatter: (val: number) => `${val.toFixed(1)}%`, // Show percentage
                },
                responsive: [
                    {
                        breakpoint: 768,
                        options: {
                            chart: { height: 200 },
                            legend: { position: 'bottom' },
                        },
                    },
                ],
            }) as ILargeRecord,
        [data?.mortgageChart?.mortgageTypeDistribution?.labels]
    );

    const mortgageChartSeries = useMemo(
        () => data?.mortgageChart?.mortgageTypeDistribution?.values || [], // Counts
        [data?.mortgageChart?.mortgageTypeDistribution?.values]
    );

    useEffect(() => {
        getDashboardStats().then(setData);
    }, []);

    return data === undefined ? (
        <Loading />
    ) : (
        <>
            <p className="text-2xl font-bold">Dashboard</p>
            <p className="text-gray-500">
                Track and manage mortgage applications across all stages
            </p>
            <div className="overflow-x-auto w-full no-scrollbar">
                <div className="flex gap-4">
                    {information.map((info) => (
                        <InfoCard
                            key={info.label}
                            label={info.label}
                            value={info.value}
                            // subTitle={info.subTitle}
                            color={info.color}
                            icon={info.icon}
                        />
                    ))}
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4 w-full mt-4">
                <div className="flex flex-col app-container !p-0 rounded-lg overflow-hidden border w-full">
                    <div className="bg-primary-100 px-4 py-3">
                        <p className="text-primary-500 font-bold text-xl">
                            {user?.role == 'admin'
                                ? 'Client & Brokers Information'
                                : 'Client Information'}
                        </p>
                        <p className="text-gray-500 text-sm">
                            {user?.role === 'admin'
                                ? 'Recent clients and top-performing brokers'
                                : 'Recent clients'}
                        </p>
                    </div>
                    <div className="px-4 py-3">
                        {user?.role === 'admin' && (
                            <p className="text-lg font-bold">Recent Clients</p>
                        )}
                        <div className="divide-y">
                            {(data?.clientBrokerInfo?.recentClients?.length ||
                                0) > 0 ? (
                                data?.clientBrokerInfo?.recentClients
                                    ?.slice(
                                        0,
                                        user?.role != 'admin' ? undefined : 3
                                    )
                                    ?.map((client) => (
                                        <div
                                            className="flex gap-2 flex-col sm:flex-row justify-between py-3"
                                            key={generateKey()}
                                        >
                                            <p className="text-sm capitalize">
                                                {client.name}
                                            </p>
                                            <p className="text-gray-500 text-xs">
                                                {client.email}
                                            </p>
                                        </div>
                                    ))
                            ) : (
                                <p className="text-gray-500 text-center text-xl w-full py-10">
                                    No data available
                                </p>
                            )}
                        </div>
                        {user?.role === 'admin' && (
                            <>
                                <p className="text-lg font-bold mt-3">
                                    Top Brokers
                                </p>
                                <div>
                                    {(data?.brokerInfo?.topBrokers?.length ||
                                        0) > 0 ? (
                                        data?.brokerInfo?.topBrokers?.map(
                                            (broker) => (
                                                <div
                                                    className="flex gap-2 flex-col py-3"
                                                    key={generateKey()}
                                                >
                                                    <div className="flex gap-2 flex-col sm:flex-row justify-between">
                                                        <p className="text-sm capitalize">
                                                            {broker.name}
                                                        </p>
                                                        <p className="text-gray-500 text-xs">
                                                            {
                                                                broker.completionRate
                                                            }
                                                            %
                                                        </p>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                        <div
                                                            className="bg-blue-600 h-2 rounded-full"
                                                            style={{
                                                                width: `${broker.completionRate}%`,
                                                            }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            )
                                        )
                                    ) : (
                                        <p className="text-gray-500 text-center text-xl w-full py-10">
                                            No data available
                                        </p>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
                {user?.role !== 'introducer' && (
                    <div className="flex flex-col app-container !p-0 rounded-lg overflow-hidden border w-full">
                        <div className="bg-primary-100 px-4 py-3">
                            <p className="text-primary-500 font-bold text-xl">
                                Recent Activity
                            </p>
                            <p className="text-gray-500 text-sm">
                                Latest actions and updates
                            </p>
                        </div>
                        <div className="px-4 py-3 flex flex-col gap-2">
                            {(data?.recentActivity?.recentActivity?.length ||
                                0) > 0 ? (
                                data?.recentActivity?.recentActivity?.map(
                                    (activity) => (
                                        <div
                                            className="flex gap-1 flex-col p-2 px-3 border bg-gray-100 rounded-lg"
                                            key={generateKey()}
                                        >
                                            <div className="flex gap-2 w-full items-center justify-between">
                                                <p className="text-sm capitalize">
                                                    {activity.userName}
                                                </p>
                                                <p className="text-gray-500 text-xs">
                                                    {getFriendlyTimestamp(
                                                        activity.createdAt
                                                    )}
                                                </p>
                                            </div>
                                            <p className="flex text-gray-500 text-sm">
                                                {activity.action}
                                            </p>
                                        </div>
                                    )
                                )
                            ) : (
                                <p className="text-gray-500 text-center text-xl w-full py-10">
                                    No data available
                                </p>
                            )}
                        </div>
                    </div>
                )}
                <div className="flex flex-col app-container !p-0 rounded-lg overflow-hidden border w-full">
                    <div className="bg-primary-100 px-4 py-3">
                        <p className="text-primary-500 font-bold text-xl">
                            Onboarding Actions
                        </p>
                        <p className="text-gray-500 text-sm">
                            Create new client or broker profiles
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 w-full h-full items-center justify-center py-5 px-2">
                        <button
                            className="app-button-fill"
                            onClick={() => navigate(routes.signUp)}
                        >
                            New Client Profile
                        </button>
                        {user?.role === 'admin' && (
                            <button
                                className="app-button-fill"
                                onClick={() => navigate(routes.signUp)}
                            >
                                New Advisor Profile
                            </button>
                        )}
                    </div>
                </div>
            </div>
            {['admin', 'caseWorker'].includes(user?.role || '') && (
                <div className="flex flex-col md:flex-row gap-4 w-full mt-4">
                    <div className="flex flex-col app-container !p-0 rounded-lg overflow-hidden border w-full">
                        <div className="bg-primary-100 px-4 py-3">
                            <p className="text-primary-500 font-bold text-xl">
                                Case Completion Rate
                            </p>
                            <p className="text-gray-500 text-sm">
                                Number of cases completed across stages
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 w-full p-4">
                            {chartSeries?.length > 0 ? (
                                <ApexCharts
                                    options={chartOptions}
                                    series={chartSeries}
                                    type="bar"
                                    height={250}
                                />
                            ) : (
                                <p className="text-gray-500 text-center text-xl w-full py-10">
                                    No data available
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-col app-container !p-0 rounded-lg overflow-hidden border w-full">
                        <div className="bg-primary-100 px-4 py-3">
                            <p className="text-primary-500 font-bold text-xl">
                                Mortgage Type Distribution
                            </p>
                            <p className="text-gray-500 text-sm">
                                Distribution of mortgage types
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 w-full p-4">
                            {mortgageChartSeries.length > 0 ? (
                                <ApexCharts
                                    options={mortgageChartOptions}
                                    series={mortgageChartSeries}
                                    type="pie" // Or 'donut'
                                    height={250}
                                />
                            ) : (
                                <p className="text-gray-500 text-center text-xl w-full py-10">
                                    No data available
                                </p>
                            )}
                        </div>
                    </div>
                    {/* <div className="flex flex-col app-container !p-0 rounded-lg overflow-hidden border w-full">
                    <div className="bg-primary-100 px-4 py-3">
                        <p className="text-primary-500 font-bold text-xl">
                            Average Completion Time
                        </p>
                        <p className="text-gray-500 text-sm">
                            Time taken to complete mortgage cases
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 w-full h-full items-center justify-center">
                        <p className="text-gray-500">Coming soon...</p>
                    </div>
                </div> */}
                </div>
            )}
            <div className="mb-10" />
        </>
    );
};
