import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaChevronRight } from "react-icons/fa6";
import { useLocation } from 'react-router-dom';
import { FaChevronLeft } from 'react-icons/fa6';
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

    const [startIndex, setStartIndex] = useState(0);
    const visibleItems = 4;

    const nextSlide = () => {
        if (startIndex + visibleItems < tabs.length) {
            setStartIndex(startIndex + 4);
        }
    };

    const prevSlide = () => {
        if (startIndex - visibleItems >= 0) {
            setStartIndex(startIndex - visibleItems);
        }
    };

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const tabFromURL = params.get('tab');

        if (tabFromURL) {
            setActiveTab(tabFromURL);
        }
    }, [location]);

    const textVariants = {
        hidden: { opacity: 0, x: -2000 },
        visible: (i: any) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.4, duration: 0.6, ease: 'easeOut' },
        }),
    };

    const tabs = [
        { id: 'protections', label: 'Protections' },
        { id: 'criticalilllnescover', label: 'Critical Illness Cover' },
        {
            id: 'residentialbuildinginsurance',
            label: 'Residential Building Insurance',
        },
        { id: 'contentsinsurance', label: 'Contents Insurance' },
        {
            id: 'incomeandaccidentprotection',
            label: 'Income & Accident Protection',
        },
        { id: 'landlordinsurance', label: 'LandLord Insurance' },
        { id: 'commercialinsurance', label: 'Commercial Insurance' },
        { id: 'privatemedicalinsurance', label: 'Private Medical Insurance' },
    ];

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
        incomeandaccidentprotection: {
            name: 'Income and accident protection',
            firstPara:
                'Income and accident protection insurance in the UK provides crucial financial support in case of unexpected events that result in loss of income or incur medical expenses. These policies are designed to safeguard individuals and families by providing a replacement income or lump sum payout if the policyholder becomes unable to work due to illness, injury, or disability. This insurance ensures that essential expenses such as mortgage payments, bills, and living costs can still be met during periods of financial uncertainty.',
            secondPara:
                'There are various types of income and accident protection policies available to cater to different needs. Income protection insurance, for example, replaces a portion of the policyholder’s income if they are unable to work due to illness or injury. This coverage typically continues until the individual can return to work or reaches retirement age. Accident protection insurance, on the other hand, provides a lump sum payment if the policyholder suffers a specified injury or accident, helping to cover medical expenses or other financial obligations that arise as a result of the accident.',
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
        landlordinsurance: {
            name: 'Landlord Insurance',
            firstPara:
                'Landlord insurance in the UK is essential for property owners renting out residential or commercial properties. Unlike standard home insurance, landlord insurance provides specific coverage to protect landlords from financial losses associated with renting out their properties. This type of insurance typically includes buildings insurance to cover the structure of the property against risks such as fire, flooding, or vandalism. It may also include contents insurance for furnishings and fixtures provided by the landlord, and liability insurance to protect against claims from tenants or third parties injured on the property.',
            secondPara:
                'There are different levels of landlord insurance policies available, ranging from basic to comprehensive coverage. Basic policies usually cover essential risks such as fire and theft, while more comprehensive policies may include additional protections like rent guarantee insurance, which compensates landlords if tenants fail to pay rent. Landlord insurance is crucial for safeguarding rental income and investments, providing peace of mind that potential financial losses due to unforeseen circumstances are covered.',
            image: 'images/protection_criticalillness_main.svg',
            card1Image: 'images/bank-line.svg',
            card1Span: 'Property Protection:',
            card1Text:
                'Covers damage to the building caused by fire, storms, vandalism, or tenants, ensuring your investment remains secure.',
            card2Image: 'images/exchange-2-line.svg',
            card2Span: 'Loss of Rent Coverage:',
            card2Text:
                'Provides compensation if the property becomes uninhabitable due to covered events, helping you maintain financial stability.',
            description:
                'When selecting a landlord insurance policy, consider factors such as building coverage, contents coverage, liability protection, and rent guarantee options. Comparing different policies and understanding exclusions is essential to ensure comprehensive protection. Regularly reviewing and updating your policy can help keep up with changes in property value, rental income, and legal requirements.',
            image1: 'images/protection1.svg',
            image2: 'images/protection2.svg',
        },
        commercialinsurance: {
            name: 'Commercial Insurance',
            firstPara:
                'Commercial insurance in the UK is essential for protecting businesses from various risks and liabilities that could impact their operations and financial stability. These insurance policies are tailored to meet the specific needs of businesses across different industries, offering coverage for property damage, liability claims, business interruption, and more. Whether you run a small local business or a large corporation, having the right commercial insurance can provide peace of mind and ensure that your business can continue to thrive even in challenging circumstances.',
            secondPara:
                'There are several types of commercial insurance policies available to UK businesses. Property insurance, for example, protects your business premises, equipment, and inventory against risks such as fire, theft, and natural disasters. Liability insurance covers legal costs and compensation payments if your business is sued for negligence, injury, or property damage caused to third parties. Business interruption insurance helps cover lost income and ongoing expenses if your business operations are interrupted due to covered events like fires or floods.',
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
        privatemedicalinsurance: {
            name: 'Private Medical Insurance',
            firstPara:
                'Private medical insurance (PMI) in the UK offers individuals and families the peace of mind that comes with access to private healthcare services. With PMI, policyholders can benefit from reduced waiting times for consultations, diagnostic tests, and treatments, compared to the National Health Service (NHS). This means faster access to medical specialists and advanced treatment options, which can significantly improve health outcomes and patient satisfaction. Additionally, PMI often includes access to private hospitals and clinics, offering a higher standard of comfort and personalized care.',
            secondPara:
                'One of the key advantages of private medical insurance is the ability to choose when and where you receive treatment. This flexibility allows policyholders to schedule appointments and procedures at times that are most convenient for them, avoiding the often lengthy NHS waiting lists. Furthermore, PMI policies can cover a wide range of services, including inpatient and outpatient care, mental health support, physiotherapy, and elective surgeries. Some policies also offer additional benefits such as dental care, optical services, and alternative therapies, providing comprehensive healthcare coverage tailored to individual needs.',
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
            question: 'What is life insurance?',
            answer: 'Life insurance is a policy that pays out a lump sum to your beneficiaries in the event of your death. This payout can help cover financial obligations and support your loved ones during a difficult time.',
        },
        {
            question: 'How much life insurance coverage do I need?',
            answer: 'Answer for deposit question.',
        },
        {
            question:
                'What is the difference between term life insurance and whole-of-life insurance?',
            answer: 'Answer for poor credit history question.',
        },
        {
            question:
                'Can I get life insurance if I have a pre-existing medical condition?',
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
                        <a
                            href="/contact"
                            className="app-secondary-button-fill h-12 w-fit"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-20 pt-10 lg:pt-10">
                {/* Tabs Section */}
                <div className="w-full relative bg-[#F5F5F7]">
                    <div className=" flex items-center justify-center">
                        {/* Left Navigation Button */}
                        <button
                            className="absolute left-0 mr-20"
                            onClick={prevSlide}
                            disabled={startIndex === 0}
                            style={{
                                visibility:
                                    startIndex === 0 ? 'hidden' : 'visible',
                            }}
                        >
                            <FaChevronLeft
                                size={28}
                                className="text-primary-400"
                            />
                        </button>

                        {/* Tabs*/}
                        <div className="flex flex-wrap justify-start p-2 w-full overflow-auto">
                            {tabs
                                .slice(startIndex, startIndex + visibleItems)
                                .map((tab) => (
                                    <button
                                        key={tab.id}
                                        className={`text-gray-500 hover:text-primary-400 px-2 md:px-6 py-2 rounded font-semibold text-xs md:text-xl ${
                                            activeTab === tab.id
                                                ? 'text-primary-400 bg-white'
                                                : ''
                                        }`}
                                        onClick={() => setActiveTab(tab.id)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                        </div>

                        {/* Right Navigation Button */}
                        <button
                            className="absolute right-0 md:right-28 bg-transparent "
                            onClick={nextSlide}
                            disabled={startIndex + visibleItems >= tabs.length}
                            style={{
                                visibility:
                                    startIndex + visibleItems >= tabs.length
                                        ? 'hidden'
                                        : 'visible',
                            }}
                        >
                            <FaChevronRight
                                size={28}
                                className="text-primary-400"
                            />
                        </button>
                    </div>
                </div>

                {/* Content Section */}
                <div className="container py-10 grid grid-cols-1 lg:grid-cols-2 gap-4">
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
                            className="max-w-full"
                        />
                    </div>
                </div>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                <div className="p-8 bg-primary-300 lg:h-64 ">
                    <img
                        src={insuranceType?.[activeTab]?.card1Image}
                        alt="House in hands"
                        className="mt-2 mb-8"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {insuranceType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {insuranceType?.[activeTab]?.card1Text}
                    </p>
                </div>

                <div className="p-8 bg-primary-300 lg:h-64">
                    <img
                        src={insuranceType?.[activeTab]?.card2Image}
                        alt="House in hands"
                        className="mt-2 mb-8"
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
                                <a href='/contact'
                                    className="app-secondary-button-fill h-12 w-fit !bg-white hover:!bg-black mt-12"
                                    // className="mt-4 px-6 py-2 bg-white text-green-700 font-semibold rounded-lg shadow-lg hover:bg-gray-200"
                                >
                                    Contact us
                                </a>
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
            <div className="w-full bg-[#DDFA88] py-5 px-3 md:px-10 lg:px-20 h-auto md:h-40 md:flex justify-between items-center mb-20">
                <h1 className="text-3xl lg:text-5xl text-[#202124]">
                    Contact with us for <br />
                    any advice
                </h1>
                <div className="lg:pe-10 mt-5 md:mt-0">
                    <h1 className="text-2xl lg:text-5xl md:mb-2 text-[#00482F]">
                        0190 8046 306
                    </h1>
                    <p className="text-lg lg:text-2xl text-[#202124]">
                        Need help? Call us now
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Protection;
