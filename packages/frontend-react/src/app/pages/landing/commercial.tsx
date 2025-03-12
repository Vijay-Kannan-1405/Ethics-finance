import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import TestimonialsCarousel from 'src/app/components/testimonals';
import ParallexContent from 'src/app/components/parallexContent';
import { FiPlus } from 'react-icons/fi';
import Heroimage from 'src/app/components/heroImage';
import BackToTop from 'src/app/components/backToTopButton';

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

const Commercial = () => {
    const location = useLocation();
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
        { id: 'businessLoans', label: 'Business Loans' },
    ];

    const commercialType: Record<string, MortgageCategory> = {
        mortgages: {
            name: 'Mortgages',
            firstPara:
                'UK commercial mortgages are designed for businesses looking to purchase or refinance commercial property. These properties can range from office buildings, retail units, warehouses, and industrial spaces to more specialized properties like hotels and care homes. Unlike residential mortgages, commercial mortgages are tailored to the unique needs of businesses, offering flexible terms and conditions to support growth and operational needs. Whether you are expanding your business premises, investing in new property, or refinancing existing loans, a commercial mortgage can provide the necessary funding to achieve your business goals.',
            secondPara:
                'The application process for a commercial mortgage involves a thorough assessment of the business’s financial health, including profit and loss statements, balance sheets, and cash flow forecasts. Lenders will also consider the value and potential income of the commercial property, as well as the business’s ability to repay the loan. Typically, commercial mortgages require a larger deposit compared to residential mortgages, often ranging from 20% to 40% of the property’s value. Interest rates may also be higher, reflecting the increased risk associated with commercial lending. Engaging with a knowledgeable mortgage advisor can help businesses navigate the complexities of securing a commercial mortgage and find the best terms available.',
            image: '/images/commercial_mortage_main.svg',
            card1Image: '/images/residential7.svg',
            card1Span: 'Flexible Financing:',
            card1Text:
                'Tailored mortgage products to support various business needs, from property purchases to refinancing and expansions.',
            card2Image: '/images/residential8.svg',
            card2Span: 'Investment Growth:',
            card2Text:
                'Opportunities to invest in and expand commercial property holdings, supporting business growth and asset accumulation.',
            description:
                'In addition to purchasing new property, commercial mortgages can also be used for refinancing existing loans, releasing equity from owned properties, or funding large-scale renovations and expansions. This flexibility makes commercial mortgages a valuable financial tool for businesses at various stages of development. By leveraging the right mortgage product, businesses can optimize their property investments, manage cash flow more effectively, and create a solid foundation for long-term growth and success.',
            image1: '/images/commercial_1.svg',
            image2: '/images/commercial_2.svg',
            faqs: [
                {
                    question: 'What is a commercial mortgage?',
                    answer: 'A commercial mortgage is a loan specifically designed for businesses to purchase, refinance, or invest in commercial property. These properties can include office buildings, retail spaces, industrial units, and more. Unlike residential mortgages, commercial mortgages are tailored to the needs of businesses and typically involve more complex application processes and higher deposits.',
                },
                {
                    question:
                        'How much deposit is required for a commercial mortgage?',
                    answer: 'The deposit required for a commercial mortgage typically ranges from 20% to 40% of the property’s value. The exact amount depends on various factors, including the type of property, the financial health of the business, and the lender’s criteria. A larger deposit may result in more favorable interest rates and terms.',
                },
                {
                    question: 'Can a new business get a commercial mortgage?',
                    answer: 'Yes, new businesses can obtain a commercial mortgage, but the process may be more challenging compared to established businesses. Lenders will closely scrutinize the business plan, projected income, and financial stability. A strong business plan and additional security, such as personal guarantees, can improve the chances of securing a mortgage.',
                },
                {
                    question:
                        'What are the interest rates for commercial mortgages?',
                    answer: 'Interest rates for commercial mortgages are generally higher than those for residential mortgages, reflecting the increased risk associated with commercial lending. Rates can vary widely based on the lender, the business’s creditworthiness, the property’s value, and other factors. It is advisable to compare offers from different lenders to find the most competitive rates.',
                },
                {
                    question:
                        'What documents are required to apply for a commercial mortgage?',
                    answer: 'Applying for a commercial mortgage typically requires detailed financial documentation, including profit and loss statements, balance sheets, cash flow forecasts, business plans, and details of existing debts. Additionally, lenders may require property appraisals and personal financial statements from the business owners. Engaging with a mortgage advisor can help ensure all necessary documents are prepared and submitted correctly.',
                },
            ],
        },
        reMortgages: {
            name: 'Re-Mortgages',
            firstPara:
                'Re-mortgaging a commercial property in the UK can offer a strategic advantage for businesses seeking to optimize their financial situation. Whether the goal is to secure a better interest rate, consolidate debts, release equity, or fund business expansion, a commercial re-mortgage can provide the necessary financial flexibility. Unlike residential re-mortgages, commercial re-mortgages are tailored to the unique needs of businesses, taking into account factors such as the type of property, business performance, and future growth potential.',
            secondPara:
                'One of the primary reasons businesses consider re-mortgaging their commercial properties is to take advantage of lower interest rates. If market conditions have improved since the original mortgage was taken out, re-mortgaging can significantly reduce monthly repayments, freeing up capital for other operational needs or investments. Additionally, businesses may re-mortgage to switch from a variable to a fixed rate, providing greater financial stability and predictability in their budgeting.',
            image: '/images/commercial_re_mortage_main.svg',
            card1Image: '/images/residential6.svg',
            card1Span: 'Financial Flexibility:',
            card1Text:
                'Opportunity to secure better interest rates, release equity, and consolidate debts.',
            card2Image: '/images/residential5.svg',
            card2Span: 'Strategic Investment:',
            card2Text:
                'Access to funds for business expansion, property purchases, or facility enhancements.',
            description:
                'Another key benefit of commercial re-mortgages is the ability to release equity tied up in the property. This can be particularly beneficial for businesses looking to invest in new projects, purchase additional property, or enhance their existing facilities. The funds released through re-mortgaging can also be used to consolidate existing debts, simplifying financial management and potentially reducing overall interest payments. By carefully considering the terms and conditions of re-mortgage offers, businesses can leverage their property assets to support long-term growth and financial health.',
            image1: '/images/commercial_1.svg',
            image2: '/images/commercial_2.svg',
            faqs: [
                {
                    question: 'What is a commercial re-mortgage?',
                    answer: 'A commercial re-mortgage involves taking out a new mortgage on an existing commercial property to replace the current mortgage. This can be done to take advantage of better interest rates, release equity, or consolidate debts.',
                },
                {
                    question: 'How can re-mortgaging benefit my business?',
                    answer: 'Re-mortgaging can lower your monthly mortgage payments if you secure a better interest rate, provide access to equity tied up in your property for reinvestment in the business, or consolidate multiple debts into a single, more manageable payment.',
                },
                {
                    question:
                        'What are the costs associated with re-mortgaging a commercial property?',
                    answer: 'Costs may include arrangement fees, valuation fees, legal fees, and potential early repayment charges on the existing mortgage. It’s important to consider these costs when evaluating the financial benefits of re-mortgaging.',
                },
                {
                    question:
                        'Can I re-mortgage if my business has variable income?',
                    answer: 'Yes, but lenders will closely scrutinize your business’s financial stability and income history. Demonstrating strong financial health and future income projections can improve your chances of securing a favorable re-mortgage deal.',
                },
                {
                    question: 'How long does the re-mortgaging process take?',
                    answer: 'The process can take several weeks to a few months, depending on the complexity of the transaction and the responsiveness of all parties involved. It’s advisable to start the process well in advance of when you need the funds.',
                },
            ],
        },
        businessLoans: {
            name: 'Business Loans',
            firstPara:
                'Commercial business loans in the UK provide essential funding for businesses of all sizes, supporting everything from day-to-day operations to large-scale expansions. These loans can be used for a variety of purposes, including purchasing equipment, financing inventory, investing in new property, or even refinancing existing debt. By securing a commercial business loan, companies can ensure they have the necessary capital to grow, innovate, and remain competitive in their industries.',
            secondPara:
                'One of the key advantages of commercial business loans is their flexibility. Lenders offer a range of loan products tailored to different business needs, including term loans, working capital loans, and lines of credit. Term loans provide a lump sum that is repaid over a fixed period, making them ideal for significant one-time investments such as property purchases or major equipment upgrades. Working capital loans, on the other hand, are designed to cover short-term operational expenses, helping businesses manage cash flow and maintain liquidity during seasonal fluctuations or unexpected expenses.',
            image: '/images/commercial_bussinesloan_main.svg',
            card1Image: '/images/residential4.svg',
            card1Span: 'Financial Flexibility:',
            card1Text:
                'Access to a range of loan products tailored to various business needs, from short-term operational expenses to long-term investments.',
            card2Image: '/images/residential3.svg',
            card2Span: 'Growth and Innovation:',
            card2Text:
                ' Enable businesses to invest in new projects, expand operations, and stay competitive in the market.',
            description:
                'Securing a commercial business loan typically involves a detailed application process where lenders assess the financial health of the business, including credit history, cash flow, and overall business plan. The terms and interest rates of these loans can vary widely based on factors such as the size of the loan, the duration of the repayment period, and the creditworthiness of the borrower. Businesses may benefit from consulting with financial advisors or loan specialists to navigate the loan options available and choose the best financing solution for their specific needs.',
            image1: '/images/commercial_1.svg',
            image2: '/images/commercial_2.svg',
            faqs: [
                {
                    question: 'What can commercial business loans be used for?',
                    answer: 'Commercial business loans can be used for a variety of purposes, including purchasing equipment, financing inventory, investing in property, refinancing existing debt, and covering operational expenses.',
                },
                {
                    question:
                        'What are the typical requirements for securing a commercial business loan?',
                    answer: 'Lenders generally require a detailed application that includes financial statements, credit history, cash flow projections, and a comprehensive business plan. The specific requirements may vary depending on the lender and the type of loan.',
                },
                {
                    question:
                        'How do interest rates on commercial business loans compare to other types of financing?',
                    answer: 'Interest rates on commercial business loans can vary widely based on the loan amount, repayment period, and the creditworthiness of the borrower. They may be higher than residential mortgage rates but can be competitive compared to other types of business financing like credit cards or merchant cash advances.',
                },
                {
                    question:
                        'Can startups qualify for commercial business loans?',
                    answer: 'Yes, startups can qualify for commercial business loans, although they may face stricter requirements. Lenders often look for strong business plans, projected income, and may require personal guarantees or collateral to secure the loan.',
                },
                {
                    question:
                        'How long does it take to get approved for a commercial business loan?',
                    answer: 'The approval process for a commercial business loan can take anywhere from a few weeks to several months, depending on the complexity of the application and the responsiveness of the parties involved. It’s advisable to begin the process well in advance of when the funds are needed.',
                },
            ],
        },
    };

    const toggleFAQ = (index: any) => {
        setActiveIndex(index === activeIndex ? null : index);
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
            className="w-full overflow-hidden"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
        >
            <Heroimage
                typeName="Commercial"
                propertyTypes={commercialType}
                activeTab={activeTab}
            />
            {/* Tabs */}
            <div className="px-4 md:px-10 lg:px-20">
                <div className="w-full">
                    {/* Tabs */}
                    <div className="flex items-center justify-between p-1 bg-[#f1f5f9] w-full lg:w-[500px] overflow-auto mt-14">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`text-gray-500 px-1 md:px-6 py-2  rounded font-medium text-xs md:text-base transition-all duration-200 ease-linear  ${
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
                                    Commercial{' '}
                                    {commercialType?.[activeTab]?.name}
                                </h2>

                                <motion.p
                                    className="text-[#64748b] text-[17px] mb-8"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                >
                                    {commercialType?.[activeTab]?.firstPara}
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
                                                commercialType?.[activeTab]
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
                                        Learn More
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
                                src={commercialType?.[activeTab]?.image}
                                alt="Commercial property"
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
            {/* Cards Section */}
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {/* Card 1 */}
                <div className="p-8 bg-[#EDF0FF] lg:h-auto relative overflow-hidden">
                    <motion.img
                        src={commercialType?.[activeTab]?.card1Image}
                        alt="Commercial building"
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
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                            ease: 'easeOut',
                        }}
                    >
                        <span className="text-[#001C6A]">
                            {commercialType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {commercialType?.[activeTab]?.card1Text}
                    </motion.p>
                </div>

                {/* Card 2 */}
                <div className="p-8 bg-[#EDF0FF] lg:h-auto relative overflow-hidden">
                    <motion.img
                        src={commercialType?.[activeTab]?.card2Image}
                        alt="Commercial property interior"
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
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                            ease: 'easeOut',
                        }}
                    >
                        <span className="text-[#001C6A]">
                            {commercialType?.[activeTab]?.card2Span}
                        </span>{' '}
                        {commercialType?.[activeTab]?.card2Text}
                    </motion.p>
                </div>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 text-[#64748b] text-[16px]  ">
                <p>{commercialType?.[activeTab]?.description}</p>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                    initial={{ opacity: 0, x: -200 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <img
                        src={commercialType?.[activeTab]?.image1}
                        alt="House in hands"
                        className="w-full"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 200 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <img
                        src={commercialType?.[activeTab]?.image2}
                        alt="House in hands"
                        className="w-full"
                    />
                </motion.div>
            </div>
            <ParallexContent
                title="We`re delivering the best customer experience"
                button="Contact us"
            />

            {/* FAQ Section */}
            <div className="bg-[#1C1C1C] text-white flex flex-col py-16 px-4 md:px-10 lg:px-20">
                <motion.h1
                    className="text-3xl sm:text-4xl md:text-5xl font-medium mb-12 md:mb-14"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Frequently Asked Questions
                </motion.h1>
                <div className="w-full space-y-4">
                    {commercialType?.[activeTab]?.faqs.map((faq, index) => (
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
                                    <FiPlus size={20} />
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
            <div className="w-full bg-[#001C6A] py-3 px-3 md:px-10 lg:px-20  md:flex justify-between items-center">
                <h1 className="text-3xl md:text-[32px] text-white">
                    <span className="text-[#F0B72C]">Contact </span> with us for{' '}
                    <br />
                    any advice
                </h1>
                <div className="lg:pe-10 mt-5 md:mt-0">
                    <a
                        href="phone:0190 8046 306"
                        className="text-2xl lg:text-[32px] md:mb-2 text-[#F0B72C]"
                    >
                        0190 8046 306
                    </a>
                    <p className="text-lg lg:text-2xl text-white">
                        Need help? Call us now
                    </p>
                </div>
            </div>
            <TestimonialsCarousel />
            <BackToTop />
        </motion.div>
    );
};

export default Commercial;
