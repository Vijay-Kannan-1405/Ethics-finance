import { motion } from 'framer-motion';
import { useEffect ,useState } from 'react';
import { useLocation } from 'react-router-dom';
type InsuranceCategory = {
    name: string;
    firstPara: string;
    secondPara: string;
    image: string;
    card1Image: string;
    card1Span: string;
    card1Text: string;
    card2Image: string;
    card2Span: string;
    card2Text: string;
    description: string;
    image1: string;
    image2: string;
};

const Protection = () => {
    const [activeTab, setActiveTab] = useState<any>('protections');
    const [activeIndex, setActiveIndex] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const tabFromURL = params.get("tab")

        if(tabFromURL) {
            setActiveTab(tabFromURL)
        }
    }, [location])

    const textVariants = {
        hidden: { opacity: 0, x: -2000 },
        visible: (i: any) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.4, duration: 0.6, ease: 'easeOut' },
        }),
    };

    const insuranceType: Record<string, InsuranceCategory> = {
        protections: {
            name: 'Life Insurance',
            firstPara:
                'Life insurance is a crucial component of financial planning for individuals and families in the UK, providing a safety net that ensures financial security for your loved ones in the event of your passing. By paying regular premiums, policyholders can secure a lump sum payment for their beneficiaries, helping to cover expenses such as mortgage payments, household bills, and even future educational costs for children. Life insurance provides peace of mind, knowing that those you care about most are protected from financial hardship during a difficult time.',
            secondPara:
                'There are various types of life insurance policies available to suit different needs and circumstances. Term life insurance is one of the most popular options, offering coverage for a specific period, such as 10, 20, or 30 years. This type of policy is often chosen to cover the duration of a mortgage or until children reach adulthood. Whole-of-life insurance, on the other hand, provides coverage for the entirety of the policyholder’s life, guaranteeing a payout whenever death occurs. Additionally, some policies offer critical illness cover, which provides financial support if the policyholder is diagnosed with a serious illness.',
            image: 'images/protection_lifeinsurace_main.svg',
            card1Image: 'images/hand-coin-line.svg',
            card1Span: 'Financial Security:',
            card1Text:
                'Provides a financial safety net for your loved ones, covering expenses such as mortgages, bills, and education costs.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                'Ensures that your family is protected from financial hardship in the event of your death.',
            description:
                'When selecting a life insurance policy, it’s essential to consider factors such as the amount of coverage needed, the length of the policy, and any additional benefits that may be required. Comparing quotes from different insurers can help you find the best policy to fit your budget and needs. It’s also advisable to review your policy periodically to ensure it remains adequate as your circumstances change, such as after significant life events like marriage, the birth of a child, or purchasing a home.',
            image1: 'images/protection1.svg',
            image2: 'images/protection2.svg',
        },
        criticalilllnescover: {
            name: 'Critical Illness Cover',
            firstPara:
                'Critical illness cover is an essential insurance policy for individuals seeking financial protection against serious health conditions in the UK. This type of insurance provides a lump sum payment if you are diagnosed with a specified critical illness, such as cancer, heart attack, stroke, or multiple sclerosis. The payout can be used to cover medical expenses, household bills, mortgage payments, or any other financial obligations, allowing you to focus on recovery without the added stress of financial worries. This coverage is designed to provide peace of mind, knowing that you and your family will have financial support during challenging times.',
            secondPara:
                'Critical illness cover differs from standard life insurance in that it focuses specifically on providing benefits while you are alive, after being diagnosed with a severe health condition. Policies typically cover a range of illnesses, but it is crucial to understand the specific conditions included and any exclusions. Some policies also offer additional benefits, such as partial payouts for less severe conditions or coverage for children at no extra .cost. These features make critical illness cover a versatile and valuable addition to your financial protection plan',
            image: 'images/protection_criticalillness_main.svg',
            card1Image: 'images/bank-line.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                'Provides a lump sum payment upon diagnosis of a specified critical illness, helping to cover medical costs, living expenses, and other financial commitments.',
            card2Image: 'images/exchange-2-line.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                ' Ensures financial stability and support for you and your family during challenging health crises.',
            description:
                'When choosing a critical illness policy, consider factors such as the range of conditions covered, the policy’s terms and conditions, and the amount of coverage you need. It is advisable to compare different policies and seek professional advice to ensure you select the best option for your circumstances. Regularly reviewing your policy is also important to ensure it continues to meet your needs, especially after significant life changes such as marriage, having children, or changes in your health status.',
            image1: 'images/protection1.svg',
            image2: 'images/protection2.svg',
        },
        residentialbuildinginsurance: {
            name: 'Residential Building Insurance',
            firstPara:
                'Residential building insurance is an essential safeguard for homeowners, providing financial protection against damage to the structure of your home. This type of insurance covers the cost of repairing or rebuilding your property if it is damaged by unforeseen events such as fire, floods, storms, or vandalism. Having adequate building insurance ensures that you are not left to bear the financial burden of extensive repairs or a complete rebuild, which can be incredibly costly and stressful.',
            secondPara:
                'A standard building insurance policy typically covers the main structure of your home, including the roof, walls, floors, and permanent fixtures such as kitchens and bathrooms. It also extends to outbuildings like garages, sheds, and fences. Additionally, some policies may include coverage for alternative accommodation if your home becomes uninhabitable due to an insured event. This means that while repairs are being carried out, you and your family have a place to stay, further reducing the disruption and inconvenience caused by such events.',
            image: 'images/protection_buildinginsurance_main.svg',
            card1Image: 'images/cash-line.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                ' Covers the cost of repairing or rebuilding your home in case of damage from events like fire, floods, and storms.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                ' Ensures you have coverage for alternative accommodation if your home becomes uninhabitable due to an insured event.',
            description:
                'Securing a commercial business loan typically involves a detailed application process where lenders assess the financial health of the business, including credit history, cash flow, and overall business plan. The terms and interest rates of these loans can vary widely based on factors such as the size of the loan, the duration of the repayment period, and the creditworthiness of the borrower. Businesses may benefit from consulting with financial advisors or loan specialists to navigate the loan options available and choose the best financing solution for their specific needs.',
            image1: 'images/protection3.svg',
            image2: 'images/protection4.svg',
        },
        contentsinsurance: {
            name: 'Contents Insurance',
            firstPara:
                'Contents insurance is a vital safeguard for homeowners and renters in the UK, designed to protect personal belongings within a property against risks such as theft, fire, flooding, and other unforeseen events. This type of insurance covers items like furniture, electronics, clothing, and even kitchen appliances, providing peace of mind that your possessions are protected financially. Whether you own or rent your home, ensuring you have adequate contents insurance is essential for recovering the cost of replacing or repairing items in the event of damage or loss.',
            secondPara:
                'Policies can vary significantly, so it’s important to understand what your contents insurance covers. Most policies will protect against common perils, but additional coverage might be necessary for high-value items like jewelry, art, or collectibles. Some insurers offer optional extras, such as accidental damage cover, which can be beneficial for families with children or pets. It’s also wise to check if the policy includes new-for-old replacement, which ensures that you receive the full replacement cost for damaged or stolen items, rather than their depreciated value.',
            image: 'images/protection_contentsinsurance_main.svg',
            card1Image: 'images/cash-line.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                'Access to a range of loan products tailored to various business needs, from short-term operational expenses to long-term investments.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                'Provides reassurance that your possessions are protected, reducing stress and uncertainty in the event of an incident.',
            description:
                'When selecting a contents insurance policy, consider the total value of your belongings to determine the amount of coverage you need. Conducting a thorough home inventory can help in estimating this accurately. Comparing quotes from different insurers is essential to find a policy that fits your budget and provides the best coverage for your needs. Regularly reviewing your policy is also important, especially after significant purchases or lifestyle changes, to ensure that your coverage remains adequate and up-to-date.',
            image1: 'images/protection3.svg',
            image2: 'images/protection4.svg',
        },
    };

    const faqs = [
        {
            question:
                'What is life insurance?',
            answer: "Life insurance is a policy that pays out a lump sum to your beneficiaries in the event of your death. This payout can help cover financial obligations and support your loved ones during a difficult time.",
        },
        {
            question: 'How much life insurance coverage do I need?',
            answer: 'Answer for deposit question.',
        },
        {
            question: 'What is the difference between term life insurance and whole-of-life insurance?',
            answer: 'Answer for poor credit history question.',
        },
        {
            question: 'Can I get life insurance if I have a pre-existing medical condition?',
            answer: 'Answer for AIP question.',
        },
        {
            question: 'What happens if I miss a premium payment?',
            answer: 'Answer for mortgage process time question.',
        },
    ];

    const toggleFAQ = (index: any) => {
        setActiveIndex(index === activeIndex ? null : index);
    };
    return (
        <div className="w-full">
            {/* Hero Section */}
            <div
                className="h-auto lg:h-[60vh] w-full bg-no-repeat bg-cover "
                style={{ backgroundImage: `url('images/residential_bg.svg')` }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-28 ">
                    <div className="flex flex-col gap-6 md:gap-12 sm:w-full md:w-full">
                        <div className="flex">
                            <p className="text-base md:text-xl text-white font-medium">
                                Home
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                Protections
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                            {insuranceType?.[activeTab]?.name}
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                           {insuranceType?.[activeTab]?.name}
                        </motion.p>
                        <a href='/contact' className="app-secondary-button-fill h-12 w-fit">
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-20 pt-10 lg:pt-20">
                {/* Tabs */}
                <div className="flex flex-row md:flex-row justify-around border-b border-[#9E9E9E] mb-6 w-full overflow-auto">
                    <button
                        className={`text-gray-500 hover:text-primary-400 p-2 text-xs md:text-2xl ${activeTab === 'protections' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
                        onClick={() => setActiveTab('protections')}
                    >
                        Protections
                    </button>
                    <button
                        className={`text-gray-500 hover:text-primary-400 p-2 text-xs md:text-2xl ${activeTab === 'criticalilllnescover' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
                        onClick={() => setActiveTab('criticalilllnescover')}
                    >
                        Critical Illness Cover
                    </button>
                    <button
                        className={`text-gray-500 hover:text-primary-400 p-2 text-xs md:text-2xl ${activeTab === 'residentialbuildinginsurance' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
                        onClick={() => setActiveTab('residentialbuildinginsurance')}
                    >
                        Residential Building Insurance
                    </button>
                    <button
                        className={`text-gray-500 hover:text-primary-400 p-2 text-xs md:text-2xl ${activeTab === 'contentsinsurance' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
                        onClick={() => setActiveTab('contentsinsurance')}
                    >
                        Contents Insurance
                    </button>
                </div>

                {/* Content Section */}
                <div className="container py-12 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="pr-12">
                        <h2 className="text-4xl font-medium mb-4">
                            {insuranceType?.[activeTab]?.name}
                        </h2>
                        <p className="text-[#202124] text-lg mb-4">
                            {insuranceType?.[activeTab]?.firstPara}
                        </p>
                        <p className="text-[#202124] text-lg">
                            {insuranceType?.[activeTab]?.secondPara}
                        </p>
                    </div>
                    <div className="flex justify-center items-center">
                        <img
                            src={insuranceType?.[activeTab]?.image}
                            alt="House in hands"
                            className=" max-w-full"
                        />
                    </div>
                </div>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-8 bg-primary-300">
                    <img
                        src={insuranceType?.[activeTab]?.card1Image}
                        alt="House in hands"
                        className="mt-6 mb-12"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {insuranceType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {insuranceType?.[activeTab]?.card1Text}
                    </p>
                </div>

                <div className="p-8 bg-primary-300">
                    <img
                        src={insuranceType?.[activeTab]?.card2Image}
                        alt="House in hands"
                        className="mt-6 mb-12"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {insuranceType?.[activeTab]?.card2Span}
                        </span>{' '}
                        {insuranceType?.[activeTab]?.card2Text}
                    </p>
                </div>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20">
                <p>{insuranceType?.[activeTab]?.description}</p>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <img
                        src={insuranceType?.[activeTab]?.image1}
                        alt="House in hands"
                        className=" max-w-full"
                    />
                </div>
                <div>
                    <img
                        src={insuranceType?.[activeTab]?.image2}
                        alt="House in hands"
                        className=" max-w-full"
                    />
                </div>
            </div>
            <div className="relative">
                <div
                    className="h-[300px] sm:h-[285px] md:h-[285px] w-full bg-no-repeat bg-cover flex"
                    style={{
                        backgroundImage: `url('images/layout_two.svg')`,
                    }}
                >
                    <div className="container m-auto px-4 z-10">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start">
                            {/* Left Section */}
                            <div className="text-white lg:w-[50%] text-center lg:text-left mb-8 lg:mb-0">
                                <h1 className="text-4xl lg:text-5xl font-medium mb-4">
                                    We`re delivering the best customer
                                    experience
                                </h1>
                            </div>

                            {/* Right Section */}
                            <div className="lg:w-[50%] flex items-center justify-center">
                                <button
                                    className="app-secondary-button-fill h-12 w-fit !bg-white mt-12"
                                    // className="mt-4 px-6 py-2 bg-white text-green-700 font-semibold rounded-lg shadow-lg hover:bg-gray-200"
                                >
                                    Contact us
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="green-linear h-[300px] sm:h-[285px] md:h-[285px]" />
            </div>

            {/* FAQ Section */}
            <div className="bg-[#1C1C1C] h-auto text-white flex flex-col  py-16 px-4 md:px-10 lg:px-20">
                <h1 className="text-5xl font-medium mb-16">
                    Frequently Asked Questions
                </h1>
                <div className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-700 pb-4 last:border-b-0 w-full"
                        >
                            <div
                                className="flex justify-between items-center cursor-pointer"
                                onClick={() => toggleFAQ(index)}
                            >
                                <h2
                                    className={`text-xl font-medium ${
                                        index === activeIndex
                                            ? 'text-primary-300'
                                            : 'text-white'
                                    }`}
                                >
                                    {faq.question}
                                </h2>
                                <button>
                                    {index === activeIndex ? (
                                        <img
                                            src="icons/svg/close.svg"
                                            alt="close"
                                        />
                                    ) : (
                                        <img
                                            src="icons/svg/add.svg"
                                            alt="add"
                                        />
                                    )}
                                </button>
                            </div>
                            {index === activeIndex && (
                                <p className="mt-3 text-[#FFFFFFB2] text-xl">
                                    {faq.answer}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <div className='w-full bg-[#DDFA88] py-5 px-3 md:px-10 lg:px-20 h-auto md:h-40 md:flex justify-between items-center mb-20'>
                <h1 className='text-3xl lg:text-5xl text-[#202124]'>Contact with us for <br /> 
                any advice</h1>
                <div className='lg:pe-10 mt-5 md:mt-0'>
                    <h1 className='text-2xl lg:text-5xl md:mb-2 text-[#00482F]'>0190 8046 306</h1>
                    <p className='text-lg lg:text-2xl text-[#202124]'>Need help? Call us now</p>
                </div>
            </div>
        </div>
    );
};

export default Protection;
