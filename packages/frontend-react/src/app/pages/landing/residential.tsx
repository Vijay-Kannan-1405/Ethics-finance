import { useState } from 'react';
import { motion } from 'framer-motion';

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

<<<<<<< HEAD
const Residential = () => {
=======
const residential = () => {
>>>>>>> origin/landing_page
    const [activeTab, setActiveTab] = useState<any>('mortgages');
    const [activeIndex, setActiveIndex] = useState(null);

    const residentialType: Record<string, MortgageCategory> = {
        mortgages: {
            name: 'Mortgages',
            firstPara:
                'Finding the perfect home is a significant milestone, and securing the right mortgage is a crucial part of that journey. UK residential mortgages are designed to help individuals and families finance the purchase of their homes, offering a range of options to suit different financial situations and goals. Whether you’re a first-time buyer, moving to a new home, or looking to remortgage, there are various mortgage products available, each with its own terms and conditions.',
            secondPara:
                'Mortgage lenders in the UK provide several types of residential mortgages, including fixed-rate, variable-rate, and interest-only mortgages. Fixed-rate mortgages offer the security of consistent monthly payments, while variable-rate mortgages can fluctuate with the Bank of England’s base rate. Interest-only mortgages allow borrowers to pay only the interest on the loan for a set period, with the principal due at the end of the term. Understanding these options and working with a knowledgeable mortgage advisor can help you choose the best mortgage for your needs.',
            image: 'images/mortgages_main.svg',
            card1Image: 'images/hand-coin-line.svg',
            card1Span: 'Flexible Options:',
            card1Text:
                'Wide range of mortgage products to suit different financial needs and circumstances.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Expert Guidance:',
            card2Text:
                'Professional mortgage advisors to help navigate the application process and find the best deal.',
            description:
                'Navigating the mortgage application process can be complex, but with the right guidance, it can be straightforward and manageable. Mortgage brokers and lenders will assess your financial situation, including income, expenses, credit history, and deposit amount, to determine your borrowing capacity. They will also guide you through the documentation required and provide advice on improving your eligibility. With professional support, you can secure a mortgage that fits your budget and long-term financial plans.',
            image1: 'images/residential_1.svg',
            image2: 'images/residential_2.svg',
        },
        reMortgages: {
            name: 'Re-Mortgages',
            firstPara:
                'Re-mortgaging your property can be a strategic financial move that allows you to take advantage of better interest rates, release equity, or adjust your mortgage terms to better fit your current financial situation. In the UK, re-mortgaging involves switching your existing mortgage to a new deal with either the same lender or a different one, without moving home. This process can help you save money on monthly repayments, reduce the overall cost of your mortgage, or access funds for significant expenses like home improvements.',
            secondPara:
                'When considering a re-mortgage, it’s important to evaluate the potential savings against any associated costs. These costs can include early repayment charges on your current mortgage, arrangement fees for the new mortgage, and legal fees. Despite these costs, re-mortgaging can often be financially beneficial, particularly if you can secure a lower interest rate. Working with a mortgage advisor can help you navigate the complexities of re-mortgaging and identify the best deals available to you.',
            image: 'images/re_mortgages_main.svg',
            card1Image: 'images/bank-line.svg',
            card1Span: 'Potential Cost Savings:',
            card1Text:
                'Opportunity to secure a lower interest rate and reduce monthly mortgage payments.',
            card2Image: 'images/exchange-2-line.svg',
            card2Span: 'Equity Release:',
            card2Text:
                'Access the equity in your home for major expenses or investments.',
            description:
                'The process of re-mortgaging typically involves assessing your current financial situation, comparing available mortgage products, and applying for the new mortgage. Lenders will review your income, expenses, credit history, and the current value of your property to determine your eligibility. With careful planning and expert guidance, re-mortgaging can be a straightforward process that provides substantial financial benefits, helping you to manage your mortgage more effectively and achieve your financial goals.',
            image1: 'images/residential_3.svg',
            image2: 'images/residential_2.svg',
        },
        firstTimeBuyers: {
            name: 'First Time Buyers',
            firstPara:
                'Becoming a homeowner for the first time is an exciting milestone, but it can also be a daunting experience filled with many questions and decisions. The UK residential property market offers various mortgage options tailored specifically for first-time buyers, designed to make the process more accessible and less overwhelming. With the right guidance and resources, first-time buyers can navigate the complexities of securing a mortgage and find a home that fits their needs and budget.',
            secondPara:
                'First-time buyer mortgages often come with special incentives such as lower deposit requirements, competitive interest rates, and government schemes like Help to Buy and Shared Ownership. These schemes aim to support individuals and families in stepping onto the property ladder. Help to Buy, for instance, offers equity loans to boost your deposit, while Shared Ownership allows you to buy a share of a property and pay rent on the remaining portion. Understanding these options and how they can benefit you is crucial in making an informed decision.',
            image: 'images/first_time_buyers_main.svg',
            card1Image: 'images/cash-line.svg',
            card1Span: 'Special Incentives:',
            card1Text:
                'Access to lower deposits, competitive rates, and government schemes designed to support first-time buyers.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Expert Guidance:',
            card2Text:
                ' Professional advice to help navigate the mortgage process and find the best options.',
            description:
                'The journey to homeownership begins with assessing your financial situation, including your income, expenses, and savings. It’s essential to determine how much you can afford to borrow and repay each month. Mortgage advisors can provide invaluable assistance by offering tailored advice, helping you understand the available mortgage products, and guiding you through the application process. With careful planning and professional support, first-time buyers can achieve their dream of owning a home and make a sound investment in their future.',
            image1: 'images/residential_3.svg',
            image2: 'images/residential_2.svg',
        },
        butToLetMortgages: {
            name: 'Buy-to-let Mortgages',
            firstPara:
                'Investing in a buy-to-let property can be a lucrative way to generate rental income and potentially achieve capital growth over time. In the UK, buy-to-let mortgages are specifically designed for individuals who want to purchase properties to rent out. These mortgages differ from standard residential mortgages in terms of criteria and structure, often requiring a larger deposit and higher interest rates. For potential landlords, understanding the nuances of buy-to-let mortgages is crucial to making informed investment decisions and managing the financial aspects of property ownership effectively.',
            secondPara:
                'Buy-to-let mortgages typically require a deposit of at least 25% of the property’s value, although this can vary depending on the lender and your financial circumstances. Lenders will assess the potential rental income of the property to ensure it can cover the mortgage repayments, often requiring that the rental income be 125% to 145% of the mortgage payments. This focus on rental income rather than personal income means that even those with varying income levels can qualify, provided the property itself is a sound investment. Professional advice from mortgage brokers can help identify the best deals and navigate the application process.',
            image: 'images/buy_to_let_main.svg',
            card1Image: 'images/hand-heart-line.svg',
            card1Span: 'Investment Opportunities:',
            card1Text:
                'Potential for regular rental income and capital growth through property investment.',
            card2Image: 'images/team-line.svg',
            card2Span: 'Specialized Mortgage Products:',
            card2Text:
                'Access to mortgages tailored specifically for buy-to-let investors, with criteria based on rental income.',
            description:
                'Managing a buy-to-let property involves not just securing the right mortgage but also understanding the responsibilities and costs associated with being a landlord. This includes maintenance, property management, insurance, and compliance with legal requirements such as landlord licensing and safety regulations. A well-chosen buy-to-let mortgage can help optimize your investment returns by minimizing costs and maximizing rental yield. With careful planning and the right support, buy-to-let investors can build a profitable property portfolio that provides steady income and long-term financial growth.',
            image1: 'images/residential_3.svg',
            image2: 'images/residential_2.svg',
        },
    };

    const faqs = [
        {
            question:
                'What is the difference between a fixed-rate and a variable-rate mortgage?',
            answer: "A fixed-rate mortgage offers a constant interest rate and monthly payments for a specified period, usually 2 to 5 years. A variable-rate mortgage, on the other hand, has an interest rate that can change over time based on the Bank of England's base rate or the lender's standard variable rate, meaning your monthly payments could go up or down.",
        },
        {
            question: 'How much deposit do I need to buy a house in the UK?',
            answer: 'Answer for deposit question.',
        },
        {
            question: 'Can I get a mortgage if I have a poor credit history?',
            answer: 'Answer for poor credit history question.',
        },
        {
            question: 'What is an Agreement in Principle (AIP)?',
            answer: 'Answer for AIP question.',
        },
        {
            question: 'How long does the mortgage application process take?',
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
<<<<<<< HEAD
                className="h-auto lg:h-[60vh] w-full bg-no-repeat bg-cover"
                style={{ backgroundImage: `url('images/residential_bg.svg')` }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-28">
=======
                className="h-auto md:h-[50vh] w-full bg-no-repeat bg-cover"
                style={{ backgroundImage: `url('images/residential_bg.svg')` }}
            >
                <div className="p-12 lg:px-20 lg:pt-28">
>>>>>>> origin/landing_page
                    <div className="flex flex-col gap-6 md:gap-12 sm:w-full md:w-full">
                        <div className="flex">
                            <p className="text-base md:text-xl text-white font-medium">
                                Home
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                Residential
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                Mortgages
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Residential {residentialType?.[activeTab]?.name}
                        </motion.p>

                        <button className="app-secondary-button-fill h-12 w-fit">
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>

<<<<<<< HEAD
            <div className="px-4 md:px-20 pt-10 lg:pt-20">
                {/* Tabs */}
                <div className="flex flex-row  md:justify-around border-b border-[#9E9E9E] mb-6 w-full overflow-auto">
                    <button
                        className={`text-gray-500 hover:text-primary-400 p-2 text-[12px] md:text-2xl ${activeTab === 'mortgages' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
=======
            <div className="px-4 md:px-20 pt-20">
                {/* Tabs */}
                <div className="flex flex-row md:flex-row justify-around border-b border-[#9E9E9E] mb-6 w-full overflow-auto">
                    <button
                        className={`text-gray-500 hover:text-primary-400 px-4 py-2 text-sm md:text-2xl ${activeTab === 'mortgages' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
>>>>>>> origin/landing_page
                        onClick={() => setActiveTab('mortgages')}
                    >
                        Mortgages
                    </button>
                    <button
<<<<<<< HEAD
                        className={`text-gray-500 hover:text-primary-400 p-2 text-[12px] md:text-2xl ${activeTab === 'reMortgages' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
=======
                        className={`text-gray-500 hover:text-primary-400 px-4 py-2 text-sm md:text-2xl ${activeTab === 'reMortgages' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
>>>>>>> origin/landing_page
                        onClick={() => setActiveTab('reMortgages')}
                    >
                        Re-Mortgages
                    </button>
                    <button
<<<<<<< HEAD
                        className={`text-gray-500 hover:text-primary-400 p-2 text-[12px] md:text-2xl ${activeTab === 'firstTimeBuyers' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
=======
                        className={`text-gray-500 hover:text-primary-400 px-4 py-2 text-sm md:text-2xl ${activeTab === 'firstTimeBuyers' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
>>>>>>> origin/landing_page
                        onClick={() => setActiveTab('firstTimeBuyers')}
                    >
                        First Time Buyers
                    </button>
                    <button
<<<<<<< HEAD
                        className={`text-gray-500 hover:text-primary-400 p-2 text-[12px] md:text-2xl ${activeTab === 'butToLetMortgages' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
=======
                        className={`text-gray-500 hover:text-primary-400 px-4 py-2 text-sm md:text-2xl ${activeTab === 'butToLetMortgages' ? 'text-primary-400 border-primary-400 border-b-2' : ''}`}
>>>>>>> origin/landing_page
                        onClick={() => setActiveTab('butToLetMortgages')}
                    >
                        Buy-to-let Mortgages
                    </button>
                </div>

                {/* Content Section */}
                <div className="container py-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="pr-12">
                        <h2 className="text-4xl font-medium mb-4">
                            Residential {residentialType?.[activeTab]?.name}
                        </h2>
                        <p className="text-[#202124] text-lg mb-4">
                            {residentialType?.[activeTab]?.firstPara}
                        </p>
                        <p className="text-[#202124] text-lg">
                            {residentialType?.[activeTab]?.secondPara}
                        </p>
                    </div>
                    <div className="flex justify-center items-center">
                        <img
                            src={residentialType?.[activeTab]?.image}
                            alt="House in hands"
                            className=" max-w-full"
                        />
                    </div>
                </div>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-8 bg-primary-300">
                    <img
                        src={residentialType?.[activeTab]?.card1Image}
                        alt="House in hands"
                        className="mt-6 mb-12"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {residentialType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {residentialType?.[activeTab]?.card1Text}
                    </p>
                </div>

                <div className="p-8 bg-primary-300">
                    <img
                        src={residentialType?.[activeTab]?.card2Image}
                        alt="House in hands"
                        className="mt-6 mb-12"
                    />
                    <p className="text-2xl font-medium">
                        <span className="text-primary-400">
                            {residentialType?.[activeTab]?.card2Span}
                        </span>{' '}
                        {residentialType?.[activeTab]?.card2Text}
                    </p>
                </div>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-20">
                <p>{residentialType?.[activeTab]?.description}</p>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <img
                        src={residentialType?.[activeTab]?.image1}
                        alt="House in hands"
                        className=" max-w-full"
                    />
                </div>
                <div>
                    <img
                        src={residentialType?.[activeTab]?.image2}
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

            <div className="bg-[#1C1C1C] h-auto text-white flex flex-col  py-16 px-4 md:px-20">
<<<<<<< HEAD
                <h1 className="text-3xl md:text-5xl font-medium mb-16">
=======
                <h1 className="text-5xl font-medium mb-16">
>>>>>>> origin/landing_page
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
<<<<<<< HEAD
                                    className={`text-base md:text-xl font-medium ${
=======
                                    className={`text-xl font-medium ${
>>>>>>> origin/landing_page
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
        </div>
    );
};

<<<<<<< HEAD
export default Residential;
=======
export default residential;
>>>>>>> origin/landing_page
