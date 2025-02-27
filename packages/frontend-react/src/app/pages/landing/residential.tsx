import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TestimonialsCarousel from 'src/app/components/testimonals';
// import { useNavigate } from 'react-router-dom';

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
    faqs: { question: string; answer: string }[];
};

const Residential = () => {
    // const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<any>('mortgages');
    const [activeIndex, setActiveIndex] = useState(null);
    const [showMore, setShowMore] = useState(false);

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
        { id: 'firstTimeBuyers', label: 'First Time Buyers' },
        { id: 'buyToLetMortgages', label: 'Buy-to-let Mortgages' },
    ];

    const residentialType: Record<string, MortgageCategory> = {
        mortgages: {
            name: 'Mortgages',
            firstPara:
                'Finding the perfect home is a significant milestone, and securing the right mortgage is a crucial part of that journey. UK residential mortgages are designed to help individuals and families finance the purchase of their homes, offering a range of options to suit different financial situations and goals. Whether you’re a first-time buyer, moving to a new home, or looking to remortgage, there are various mortgage products available, each with its own terms and conditions.',
            secondPara:
                'Mortgage lenders in the UK provide several types of residential mortgages, including fixed-rate, variable-rate, and interest-only mortgages. Fixed-rate mortgages offer the security of consistent monthly payments, while variable-rate mortgages can fluctuate with the Bank of England’s base rate. Interest-only mortgages allow borrowers to pay only the interest on the loan for a set period, with the principal due at the end of the term. Understanding these options and working with a knowledgeable mortgage advisor can help you choose the best mortgage for your needs.',
            image: 'https://www.residentialmtg.com/storage/user-images/1596/46a015ad-3def-4125-821e-d10fc2d355be.png',
            card1Image: 'images/residential1.svg',
            card1Span: 'Flexible Options:',
            card1Text:
                'Wide range of mortgage products to suit different financial needs and circumstances.',
            card2Image: 'images/residential2.svg',
            card2Span: 'Expert Guidance:',
            card2Text:
                'Professional mortgage advisors to help navigate the application process and find the best deal.',
            description:
                'Navigating the mortgage application process can be complex, but with the right guidance, it can be straightforward and manageable. Mortgage brokers and lenders will assess your financial situation, including income, expenses, credit history, and deposit amount, to determine your borrowing capacity. They will also guide you through the documentation required and provide advice on improving your eligibility. With professional support, you can secure a mortgage that fits your budget and long-term financial plans.',
            image1: 'images/residential_1.svg',
            image2: 'images/residential_2.svg',
            faqs: [
                {
                    question:
                        'What is the difference between a fixed-rate and a variable-rate mortgage?',
                    answer: 'A fixed-rate mortgage offers a constant interest rate and monthly payments for a specified period, usually 2 to 5 years. A variable-rate mortgage, on the other hand, has an interest rate that can change over time based on the Bank of England’s base rate or the lender’s standard variable rate, meaning your monthly payments could go up or down.',
                },
                {
                    question:
                        'How much deposit do I need to buy a house in the UK?',
                    answer: 'The typical deposit required for a residential mortgage is around 5% to 20% of the property’s purchase price. However, the larger the deposit you can put down, the more likely you are to get a better interest rate and more favorable terms from the lender.',
                },
                {
                    question:
                        'Can I get a mortgage if I have a poor credit history?',
                    answer: 'It is possible to get a mortgage with a poor credit history, but it might be more challenging. Lenders may offer you a mortgage with higher interest rates or require a larger deposit. Working with a mortgage broker who specializes in adverse credit can improve your chances of securing a mortgage.',
                },
                {
                    question: 'What is an Agreement in Principle (AIP)?',
                    answer: 'An Agreement in Principle (AIP) is a document from a lender that gives an estimate of how much you can borrow based on your current financial situation. It is not a formal mortgage offer but can be helpful when making offers on properties, as it shows sellers that you are serious and have the financial means to proceed.',
                },
                {
                    question:
                        'How long does the mortgage application process take?',
                    answer: 'The mortgage application process can vary but typically takes between 4 to 8 weeks from application to receiving the mortgage offer. This timeframe can be influenced by factors such as the complexity of your financial situation, the efficiency of the lender, and the time it takes to complete property surveys and legal checks.',
                },
            ],
        },
        reMortgages: {
            name: 'Re-Mortgages',
            firstPara:
                'Re-mortgaging your property can be a strategic financial move that allows you to take advantage of better interest rates, release equity, or adjust your mortgage terms to better fit your current financial situation. In the UK, re-mortgaging involves switching your existing mortgage to a new deal with either the same lender or a different one, without moving home. This process can help you save money on monthly repayments, reduce the overall cost of your mortgage, or access funds for significant expenses like home improvements.',
            secondPara:
                'When considering a re-mortgage, it’s important to evaluate the potential savings against any associated costs. These costs can include early repayment charges on your current mortgage, arrangement fees for the new mortgage, and legal fees. Despite these costs, re-mortgaging can often be financially beneficial, particularly if you can secure a lower interest rate. Working with a mortgage advisor can help you navigate the complexities of re-mortgaging and identify the best deals available to you.',
            image: 'images/re_mortgages_main.svg',
            card1Image: 'images/residential3.svg',
            card1Span: 'Potential Cost Savings:',
            card1Text:
                'Opportunity to secure a lower interest rate and reduce monthly mortgage payments.',
            card2Image: 'images/residential4.svg',
            card2Span: 'Equity Release:',
            card2Text:
                'Access the equity in your home for major expenses or investments.',
            description:
                'The process of re-mortgaging typically involves assessing your current financial situation, comparing available mortgage products, and applying for the new mortgage. Lenders will review your income, expenses, credit history, and the current value of your property to determine your eligibility. With careful planning and expert guidance, re-mortgaging can be a straightforward process that provides substantial financial benefits, helping you to manage your mortgage more effectively and achieve your financial goals.',
            image1: 'images/residential_3.svg',
            image2: 'images/residential_2.svg',
            faqs: [
                {
                    question: 'What is re-mortgaging?',
                    answer: 'Re-mortgaging involves switching your existing mortgage to a new deal, either with your current lender or a different one, without moving home. It can help you save on interest, reduce monthly payments, or release equity from your property.',
                },
                {
                    question: 'When should I consider re-mortgaging?',
                    answer: 'You should consider re-mortgaging if your current mortgage deal is ending, if you want to take advantage of lower interest rates, if you need to release equity, or if you want to change the terms of your mortgage. It’s also worth considering if your financial situation has improved and you may qualify for better rates.',
                },
                {
                    question: 'What costs are associated with re-mortgaging?',
                    answer: 'Costs can include early repayment charges on your existing mortgage, arrangement fees for the new mortgage, valuation fees, and legal fees. It’s important to calculate these costs to ensure that re-mortgaging will be financially beneficial for you.',
                },
                {
                    question:
                        'Can I re-mortgage if I have a fixed-rate mortgage?',
                    answer: 'Yes, you can re-mortgage if you have a fixed-rate mortgage, but you may incur early repayment charges if you switch before the fixed term ends. It’s crucial to weigh these charges against the potential savings of a new deal.',
                },
                {
                    question: 'How long does the re-mortgaging process take?',
                    answer: 'The re-mortgaging process typically takes between 4 to 8 weeks, depending on factors such as the complexity of your financial situation, the efficiency of the new lender, and the time required for property valuation and legal checks. Working with a mortgage advisor can help streamline the process.',
                },
            ],
        },
        firstTimeBuyers: {
            name: 'First Time Buyers',
            firstPara:
                'Becoming a homeowner for the first time is an exciting milestone, but it can also be a daunting experience filled with many questions and decisions. The UK residential property market offers various mortgage options tailored specifically for first-time buyers, designed to make the process more accessible and less overwhelming. With the right guidance and resources, first-time buyers can navigate the complexities of securing a mortgage and find a home that fits their needs and budget.',
            secondPara:
                'First-time buyer mortgages often come with special incentives such as lower deposit requirements, competitive interest rates, and government schemes like Help to Buy and Shared Ownership. These schemes aim to support individuals and families in stepping onto the property ladder. Help to Buy, for instance, offers equity loans to boost your deposit, while Shared Ownership allows you to buy a share of a property and pay rent on the remaining portion. Understanding these options and how they can benefit you is crucial in making an informed decision.',
            image: 'images/first_time_buyers_main.svg',
            card1Image: 'images/residential5.svg',
            card1Span: 'Special Incentives:',
            card1Text:
                'Access to lower deposits, competitive rates, and government schemes designed to support first-time buyers.',
            card2Image: 'images/residential6.svg',
            card2Span: 'Expert Guidance:',
            card2Text:
                ' Professional advice to help navigate the mortgage process and find the best options.',
            description:
                'The journey to homeownership begins with assessing your financial situation, including your income, expenses, and savings. It’s essential to determine how much you can afford to borrow and repay each month. Mortgage advisors can provide invaluable assistance by offering tailored advice, helping you understand the available mortgage products, and guiding you through the application process. With careful planning and professional support, first-time buyers can achieve their dream of owning a home and make a sound investment in their future.',
            image1: 'images/residential_3.svg',
            image2: 'images/residential_2.svg',
            faqs: [
                {
                    question:
                        'What is the minimum deposit required for a first-time buyer?',
                    answer: 'First-time buyers typically need a deposit of at least 5% to 10% of the property’s purchase price. Some lenders and government schemes might offer more favorable terms with lower deposit requirements.',
                },
                {
                    question: 'What is the Help to Buy scheme?',
                    answer: 'The Help to Buy scheme is a government initiative that provides equity loans to first-time buyers and existing homeowners, helping them purchase new-build homes with a deposit as low as 5%. The government lends up to 20% of the property price (40% in London), reducing the amount you need to borrow from a mortgage lender.',
                },
                {
                    question: 'Can I get a mortgage with a low credit score?',
                    answer: 'While a low credit score can make it more challenging to secure a mortgage, it is still possible. Some lenders specialize in offering mortgages to individuals with less-than-perfect credit. You may face higher interest rates and need a larger deposit.',
                },
                {
                    question: 'How do I know how much I can borrow?',
                    answer: 'Lenders will assess your income, expenses, credit history, and other financial commitments to determine how much you can borrow. A mortgage advisor can help you get an Agreement in Principle (AIP), which provides an estimate of the amount you might be able to borrow.',
                },
                {
                    question: 'What are the additional costs of buying a home?',
                    answer: 'In addition to your deposit and mortgage repayments, you’ll need to consider other costs such as stamp duty (if applicable), solicitor fees, survey fees, and moving expenses. It’s important to budget for these additional costs to avoid any surprises during the buying process.',
                },
            ],
        },
        buyToLetMortgages: {
            name: 'Buy-to-let Mortgages',
            firstPara:
                'Investing in a buy-to-let property can be a lucrative way to generate rental income and potentially achieve capital growth over time. In the UK, buy-to-let mortgages are specifically designed for individuals who want to purchase properties to rent out. These mortgages differ from standard residential mortgages in terms of criteria and structure, often requiring a larger deposit and higher interest rates. For potential landlords, understanding the nuances of buy-to-let mortgages is crucial to making informed investment decisions and managing the financial aspects of property ownership effectively.',
            secondPara:
                'Buy-to-let mortgages typically require a deposit of at least 25% of the property’s value, although this can vary depending on the lender and your financial circumstances. Lenders will assess the potential rental income of the property to ensure it can cover the mortgage repayments, often requiring that the rental income be 125% to 145% of the mortgage payments. This focus on rental income rather than personal income means that even those with varying income levels can qualify, provided the property itself is a sound investment. Professional advice from mortgage brokers can help identify the best deals and navigate the application process.',
            image: 'images/buy_to_let_main.svg',
            card1Image: 'images/residential7.svg',
            card1Span: 'Investment Opportunities:',
            card1Text:
                'Potential for regular rental income and capital growth through property investment.',
            card2Image: 'images/residential8.svg',
            card2Span: 'Specialized Mortgage Products:',
            card2Text:
                'Access to mortgages tailored specifically for buy-to-let investors, with criteria based on rental income.',
            description:
                'Managing a buy-to-let property involves not just securing the right mortgage but also understanding the responsibilities and costs associated with being a landlord. This includes maintenance, property management, insurance, and compliance with legal requirements such as landlord licensing and safety regulations. A well-chosen buy-to-let mortgage can help optimize your investment returns by minimizing costs and maximizing rental yield. With careful planning and the right support, buy-to-let investors can build a profitable property portfolio that provides steady income and long-term financial growth.',
            image1: 'images/residential_3.svg',
            image2: 'images/residential_2.svg',
            faqs: [
                {
                    question:
                        'How is a buy-to-let mortgage different from a residential mortgage?',
                    answer: 'A buy-to-let mortgage is specifically for purchasing properties to rent out, with criteria focused on rental income rather than personal income. It generally requires a larger deposit, higher interest rates, and considers the potential rental income to ensure it covers mortgage repayments.',
                },
                {
                    question:
                        'What deposit is required for a buy-to-let mortgage?',
                    answer: 'The typical deposit for a buy-to-let mortgage is at least 25% of the property’s value. However, this can vary depending on the lender and your financial situation. Some lenders may require higher deposits based on the property’s location and rental market conditions.',
                },
                {
                    question:
                        'Can I get a buy-to-let mortgage if I am a first-time landlord?',
                    answer: 'Yes, many lenders offer buy-to-let mortgages to first-time landlords. However, they may have stricter criteria and require a larger deposit or higher rental income coverage. Working with a mortgage advisor can help you find suitable options.',
                },
                {
                    question:
                        'How much rental income do I need to qualify for a buy-to-let mortgage?',
                    answer: 'Lenders typically require that the rental income from the property be 125% to 145% of the mortgage payments. This ensures that the rental income can cover the mortgage and other associated costs, providing a buffer for potential vacancies and maintenance expenses.',
                },
                {
                    question:
                        'What are the tax implications of a buy-to-let property?',
                    answer: 'Income from a buy-to-let property is subject to income tax. Additionally, there may be capital gains tax if you sell the property for a profit. Mortgage interest tax relief has been phased out and replaced with a tax credit based on 20% of your mortgage interest payments. It’s important to seek advice from a tax professional to understand all tax obligations and benefits.',
                },
            ],
        },
    };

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

    const pageVariants = {
        initial: { opacity: 0 },
        in: { opacity: 1 },
        out: { opacity: 0 },
    };

    const pageTransition = {
        type: 'tween',
        ease: 'anticipate',
        duration: 1,
    };

    return (
        <motion.div
            className="w-full"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
        >
            <div
                className="h-auto  w-full bg-no-repeat bg-cover bg-[#001C6A]"
                style={{ backgroundImage: `url('images/secondaryimage.svg')` }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-20">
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
                            <p className="text-base md:text-xl text-white font-medium ">
                                {residentialType?.[activeTab]?.name}
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-6xl font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Residential {residentialType?.[activeTab]?.name}
                        </motion.p>

                        <a
                            href="/contact"
                            className="app-secondary-button-fill h-12 w-fit !text-black !bg-[#F0B72C]"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-20">
                <div className="w-full">
                    {/* Tabs */}
                    <div className="flex items-center justify-between  p-1 bg-[#f1f5f9] w-full lg:w-[700px] overflow-auto mt-14">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`text-gray-500 px-1 md:px-6 py-2 rounded font-medium text-xs md:text-base transition-all duration-200 ease-linear  ${
                                    activeTab === tab.id
                                        ? '!text-[#001C6A] bg-white'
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
            <div className="w-full px-4 md:px-10 lg:px-20">
                {/* Content Section */}
                <motion.div className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Left Section */}
                    <div className="md:pr-12 items-center mt-2">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -500 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -500 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            >
                                <h2 className="text-2xl md:text-4xl font-medium text-[#020817] mb-9">
                                    Residential{' '}
                                    {residentialType?.[activeTab]?.name}
                                </h2>

                                <motion.p
                                    className="text-[#64748b] text-[17px] mb-8"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                >
                                    {residentialType?.[activeTab]?.firstPara}
                                </motion.p>

                                <AnimatePresence>
                                    {showMore && (
                                        <motion.p
                                            className="text-[#64748b] text-[17px] mb-6"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{
                                                duration: 0.5,
                                                delay: 0.3,
                                            }}
                                        >
                                            {
                                                residentialType?.[activeTab]
                                                    ?.secondPara
                                            }
                                        </motion.p>
                                    )}
                                </AnimatePresence>

                                {!showMore && (
                                    <motion.button
                                        className="px-4 py-2 bg-[#001C6A] rounded text-white font-semibold"
                                        whileHover={{ scale: 1.05 }}
                                        onClick={() => setShowMore(!showMore)}
                                    >
                                        Leaarn More
                                    </motion.button>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right Section (Image) */}
                    <div className="flex justify-center items-center">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeTab}
                                src={residentialType?.[activeTab]?.image}
                                alt="House in hands"
                                className="w-full rounded-md"
                                initial={{ opacity: 0, x: 500 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 500 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            />
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {/* Card 1 */}
                <div className="p-8 bg-[#EDF0FF] lg:h-52 relative overflow-hidden">
                    <motion.img
                        src={residentialType?.[activeTab]?.card1Image}
                        alt="House in hands"
                        className="mb-2"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            ease: 'easeOut',
                            delay: 0.1,
                        }}
                    />
                    <motion.p
                        className="text-[18px] font-normal"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                            ease: 'easeOut',
                        }}
                    >
                        <span className="text-[#001C6A]">
                            {residentialType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {residentialType?.[activeTab]?.card1Text}
                    </motion.p>
                </div>

                {/* Card 2 */}
                <div className="p-8 bg-[#EDF0FF] lg:h-52 relative overflow-hidden">
                    <motion.img
                        src={residentialType?.[activeTab]?.card2Image}
                        alt="House in hands"
                        className="mb-2"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            ease: 'easeOut',
                            delay: 0.1,
                        }}
                    />
                    <motion.p
                        className="text-[18px] font-normal"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                            ease: 'easeOut',
                        }}
                    >
                        <span className="text-[#001C6A]">
                            {residentialType?.[activeTab]?.card2Span}
                        </span>{' '}
                        {residentialType?.[activeTab]?.card2Text}
                    </motion.p>
                </div>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 text-[#64748b] text-[16px]  ">
                <p>{residentialType?.[activeTab]?.description}</p>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <img
                        src={residentialType?.[activeTab]?.image1}
                        alt="House in hands"
                        className="w-full"
                    />
                </div>
                <div>
                    <img
                        src={residentialType?.[activeTab]?.image2}
                        alt="House in hands"
                        className="w-full"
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
                                <a
                                    href="/contact"
                                    className="app-secondary-button-fill h-12 w-fit !bg-white hover:!bg-black mt-12"
                                    // className="mt-4 px-6 py-2 bg-white text-green-700 font-semibold  rounded font-semibold-lg shadow-lg hover:bg-gray-200"
                                >
                                    Contact us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="blue-linear h-[300px] sm:h-[285px] md:h-[285px]" />
            </div>
            <div className="bg-[#1C1C1C] text-white flex flex-col py-16 px-4 md:px-10 lg:px-20">
                <motion.h1
                    className="text-3xl sm:text-4xl md:text-[34px] font-medium mb-12 md:mb-14"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Frequently Asked Questions
                </motion.h1>
                <div className="w-full space-y-4">
                    {residentialType?.[activeTab]?.faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="border-b border-gray-700 pb-4 last:border-b-0 w-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                            <div
                                className="flex justify-between items-center cursor-pointer p-3 sm:p-4"
                                onClick={() => toggleFAQ(index)}
                            >
                                <h2
                                    className={`text-lg sm:text-xl font-medium transition-colors duration-300 ${
                                        index === activeIndex
                                            ? 'text-[#F0B72C]'
                                            : 'text-white'
                                    }`}
                                >
                                    {faq.question}
                                </h2>
                                <motion.button
                                    initial={{ rotate: 0 }}
                                    animate={{
                                        rotate: index === activeIndex ? 45 : 0,
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img
                                        src={
                                            index === activeIndex
                                                ? 'icons/svg/close.svg'
                                                : 'icons/svg/add.svg'
                                        }
                                        alt={
                                            index === activeIndex
                                                ? 'close'
                                                : 'add'
                                        }
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                    />
                                </motion.button>
                            </div>
                            {index === activeIndex && (
                                <motion.p
                                    className="mt-3 text-[#FFFFFFB2] text-base sm:text-lg md:text-xl px-4"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {faq.answer}
                                </motion.p>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
            {/* Call-to-Action Section */}
            <motion.div
                className="bg-[#001C6A] py-3 px-6 md:px-10 lg:px-20 text-white flex flex-col md:flex-row items-center justify-between text-center md:text-left"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <motion.div
                    className="text-[32px]"
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 12 }}
                    viewport={{ once: true }}
                >
                    Get your <span className="text-[#F0B72C]">FREE</span>
                    <br />
                    financial advice
                </motion.div>

                <motion.div
                    className="mt-4 md:mt-0 lg:pr-12"
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 12 }}
                    viewport={{ once: true }}
                >
                    <p className="text-[32px] text-[#F0B72C]">0190 8046 306</p>
                    <p className="text-2xl mt-1">info@ethicsfinance.co.uk</p>
                </motion.div>
            </motion.div>
            <TestimonialsCarousel />
        </motion.div>
    );
};

export default Residential;
