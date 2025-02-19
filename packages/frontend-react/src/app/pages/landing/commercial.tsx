import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

type MortgageCategory = {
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

const Commercial = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState<any>('mortgages');
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const tabFromURL = params.get('tab');

        if (tabFromURL) {
            setActiveTab(tabFromURL);
        }
    }, [location]);

    const tabs = [
        { id: 'mortgages', label: 'Mortgages' },
        { id: 'reMortgages', label: 'Re-Mortgages' },
        { id: 'businessLoans', label: 'Business Loans' },
    ];

    const commercialType: Record<string, MortgageCategory> = {
        mortgages: {
            name: 'Mortgages',
            firstPara:
                'UK commercial mortgages are designed for businesses looking to purchase or refinance commercial property. These properties can range from office buildings, retail units, warehouses, and industrial spaces to more specialized properties like hotels and care homes. Unlike residential mortgages, commercial mortgages are tailored to the unique needs of businesses, offering flexible terms and conditions to support growth and operational needs. Whether you are expanding your business premises, investing in new property, or refinancing existing loans, a commercial mortgage can provide the necessary funding to achieve your business goals.',
            secondPara:
                'The application process for a commercial mortgage involves a thorough assessment of the business’s financial health, including profit and loss statements, balance sheets, and cash flow forecasts. Lenders will also consider the value and potential income of the commercial property, as well as the business’s ability to repay the loan. Typically, commercial mortgages require a larger deposit compared to residential mortgages, often ranging from 20% to 40% of the property’s value. Interest rates may also be higher, reflecting the increased risk associated with commercial lending. Engaging with a knowledgeable mortgage advisor can help businesses navigate the complexities of securing a commercial mortgage and find the best terms available.',
            image: 'images/commercial_mortage_main.svg',
            card1Image: 'images/hand-coin-line.svg',
            card1Span: 'Flexible Financing:',
            card1Text:
                'Tailored mortgage products to support various business needs, from property purchases to refinancing and expansions.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Investment Growth:',
            card2Text:
                'Opportunities to invest in and expand commercial property holdings, supporting business growth and asset accumulation.',
            description:
                'In addition to purchasing new property, commercial mortgages can also be used for refinancing existing loans, releasing equity from owned properties, or funding large-scale renovations and expansions. This flexibility makes commercial mortgages a valuable financial tool for businesses at various stages of development. By leveraging the right mortgage product, businesses can optimize their property investments, manage cash flow more effectively, and create a solid foundation for long-term growth and success.',
            image1: 'images/commercial_1.svg',
            image2: 'images/commercial_2.svg',
        },
        reMortgages: {
            name: 'Re-Mortgages',
            firstPara:
                'Re-mortgaging a commercial property in the UK can offer a strategic advantage for businesses seeking to optimize their financial situation. Whether the goal is to secure a better interest rate, consolidate debts, release equity, or fund business expansion, a commercial re-mortgage can provide the necessary financial flexibility. Unlike residential re-mortgages, commercial re-mortgages are tailored to the unique needs of businesses, taking into account factors such as the type of property, business performance, and future growth potential.',
            secondPara:
                'One of the primary reasons businesses consider re-mortgaging their commercial properties is to take advantage of lower interest rates. If market conditions have improved since the original mortgage was taken out, re-mortgaging can significantly reduce monthly repayments, freeing up capital for other operational needs or investments. Additionally, businesses may re-mortgage to switch from a variable to a fixed rate, providing greater financial stability and predictability in their budgeting.',
            image: 'images/commercial_re_mortage_main.svg',
            card1Image: 'images/bank-line.svg',
            card1Span: 'Financial Flexibility:',
            card1Text:
                'Opportunity to secure better interest rates, release equity, and consolidate debts.',
            card2Image: 'images/exchange-2-line.svg',
            card2Span: 'Strategic Investment:',
            card2Text:
                'Access to funds for business expansion, property purchases, or facility enhancements.',
            description:
                'Another key benefit of commercial re-mortgages is the ability to release equity tied up in the property. This can be particularly beneficial for businesses looking to invest in new projects, purchase additional property, or enhance their existing facilities. The funds released through re-mortgaging can also be used to consolidate existing debts, simplifying financial management and potentially reducing overall interest payments. By carefully considering the terms and conditions of re-mortgage offers, businesses can leverage their property assets to support long-term growth and financial health.',
            image1: 'images/commercial_1.svg',
            image2: 'images/commercial_2.svg',
        },
        businessLoans: {
            name: 'Business Loans',
            firstPara:
                'Commercial business loans in the UK provide essential funding for businesses of all sizes, supporting everything from day-to-day operations to large-scale expansions. These loans can be used for a variety of purposes, including purchasing equipment, financing inventory, investing in new property, or even refinancing existing debt. By securing a commercial business loan, companies can ensure they have the necessary capital to grow, innovate, and remain competitive in their industries.',
            secondPara:
                'One of the key advantages of commercial business loans is their flexibility. Lenders offer a range of loan products tailored to different business needs, including term loans, working capital loans, and lines of credit. Term loans provide a lump sum that is repaid over a fixed period, making them ideal for significant one-time investments such as property purchases or major equipment upgrades. Working capital loans, on the other hand, are designed to cover short-term operational expenses, helping businesses manage cash flow and maintain liquidity during seasonal fluctuations or unexpected expenses.',
            image: 'images/commercial_bussinesloan_main.svg',
            card1Image: 'images/cash-line.svg',
            card1Span: 'Financial Flexibility:',
            card1Text:
                'Access to a range of loan products tailored to various business needs, from short-term operational expenses to long-term investments.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Growth and Innovation:',
            card2Text:
                ' Enable businesses to invest in new projects, expand operations, and stay competitive in the market.',
            description:
                'Securing a commercial business loan typically involves a detailed application process where lenders assess the financial health of the business, including credit history, cash flow, and overall business plan. The terms and interest rates of these loans can vary widely based on factors such as the size of the loan, the duration of the repayment period, and the creditworthiness of the borrower. Businesses may benefit from consulting with financial advisors or loan specialists to navigate the loan options available and choose the best financing solution for their specific needs.',
            image1: 'images/commercial_1.svg',
            image2: 'images/commercial_2.svg',
        },
    };

    const faqs = [
        {
            question: 'What is a commercial mortgage?',
            answer: 'A commercial mortgage is a loan specifically designed for businesses to purchase, refinance, or invest in commercial property. These properties can include office buildings, retail spaces, industrial units, and more. Unlike residential mortgages, commercial mortgages are tailored to the needs of businesses and typically involve more complex application processes and higher deposits.',
        },
        {
            question: 'How much deposit is required for a commercial mortgage?',
            answer: 'Answer for deposit question.',
        },
        {
            question: 'Can a new business get a commercial mortgage?',
            answer: 'Answer for poor credit history question.',
        },
        {
            question: 'What are the interest rates for commercial mortgages?',
            answer: 'Answer for AIP question.',
        },
        {
            question:
                'What documents are required to apply for a commercial mortgage?',
            answer: 'Answer for mortgage process time question.',
        },
    ];

    const toggleFAQ = (index: any) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    const textVariants = {
        hidden: { opacity: 0, x: -2000 },
        visible: (i: any) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.4, duration: 0.6, ease: 'easeOut' },
        }),
    };

    return (
        <div className="w-full">
            <div
                className="h-auto lg:h-[60vh] w-full bg-no-repeat bg-cover "
                style={{ backgroundImage: `url('images/residential_bg.svg')` }}
            >
                <div className="px-5 py-12 md:px-10 lg:px-20 lg:pt-28 ">
                    <div className="flex flex-col gap-6 md:gap-12 sm:w-full md:w-full">
                        <div className="flex">
                            <p className="text-base md:text-xl text-white font-medium">
                                Home
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                Commercial
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                {commercialType?.[activeTab]?.name}
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Commercial {commercialType?.[activeTab]?.name}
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
            {/* Tabs */}
            <div className="px-4 md:px-10 lg:px-20">
                <div className="w-full bg-[#F5F5F7]">
                    {/* Tabs */}
                    <div className="flex flex-row justify-between w-full lg:w-2/4 overflow-auto mt-10 p-2">
                        {tabs.map((tab) => (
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
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-20 pt-10 lg:pt-10">
                {/* Content Section */}
                <div className="container  grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="pr-12">
                        <h2 className="text-4xl font-medium mb-4">
                            Commercial {commercialType?.[activeTab]?.name}
                        </h2>
                        <p className="text-[#202124] text-lg mb-4">
                            {commercialType?.[activeTab]?.firstPara}
                        </p>
                        <p className="text-[#202124] text-lg">
                            {commercialType?.[activeTab]?.secondPara}
                        </p>
                    </div>
                    <div className="flex justify-center items-center">
                        <img
                            src={commercialType?.[activeTab]?.image}
                            alt="House in hands"
                            className=" max-w-full"
                        />
                    </div>
                </div>
            </div>
            <div className="ccontainer min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                <div className="p-8 bg-primary-300 lg:h-64 ">
                    <img
                        src={commercialType?.[activeTab]?.card1Image}
                        alt="House in hands"
                        className="mt-2 mb-8"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {commercialType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {commercialType?.[activeTab]?.card1Text}
                    </p>
                </div>

                <div className="p-8 bg-primary-300 lg:h-64 ">
                    <img
                        src={commercialType?.[activeTab]?.card2Image}
                        alt="House in hands"
                        className="mt-2 mb-8"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {commercialType?.[activeTab]?.card2Span}
                        </span>{' '}
                        {commercialType?.[activeTab]?.card2Text}
                    </p>
                </div>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-20">
                <p>{commercialType?.[activeTab]?.description}</p>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <img
                        src={commercialType?.[activeTab]?.image1}
                        alt="House in hands"
                        className=" max-w-full"
                    />
                </div>
                <div>
                    <img
                        src={commercialType?.[activeTab]?.image2}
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

export default Commercial;
