import { motion } from 'framer-motion';
// import { FormBuilder } from 'src/app/components/form/main';
// import { IFormField } from 'src/app/components/form/form.types';
// import SelectField from 'src/app/components/form/selectField';
import { useEffect, useState } from 'react';
import { TiMediaPlay, TiMediaPlayReverse } from 'react-icons/ti';
import { useNavigate } from 'react-router-dom';
const Home = () => {
    const navigate = useNavigate();

    type Category = 'Residential' | 'Commercial' | 'Protection';

    const [selectedCategory, setSelectedCategory] =
        useState<Category>('Residential');
    const services: Record<
        Category,
        { title: string; description: string; image: string; path: string }[]
    > = {
        Residential: [
            {
                title: 'Mortgage',
                description:
                    'Embark on your journey to homeownership with our tailored mortgage solutions. Our expert advisors guide you through the process, ensuring competitive rates and a seamless experience. Trust us to make your dream home a reality.',
                image: '/images/mortgage_home.svg',
                path: 'residential',
            },
            {
                title: 'Re-mortgage',
                description:
                    'Unlock the potential of your property with our re-mortgage expertise. Our dedicated team tailors solutions to suit your changing needs, offering competitive rates and flexible terms. Trust us to navigate your re-mortgage journey with ease.',
                image: '/images/re_mortgage_home.svg',
                path: 'residential',
            },
            {
                title: 'First-time buyers',
                description:
                    'Our first-time buyer service offers expert guidance and competitive rates to make your dream home a reality. Trust us to navigate the process smoothly and support you every step of the way.',
                image: '/images/first_time_buyers_home.svg',
                path: 'residential',
            },
            {
                title: 'Buy-to-let mortgage',
                description:
                    'EthicsFinance Ltd offers specialised buy-to-let mortgage services tailored for property investors. Our service includes competitive interest rates, flexible repayment options, and expert advice to help you maximise rental income.',
                image: '/images/buy_to_let_home.svg',
                path: 'residential',
            },
        ],
        Commercial: [
            {
                title: 'Mortgage',
                description:
                    'We specialise in providing tailored commercial mortgage solutions to businesses of all sizes. Our expert team works closely with clients to understand their unique needs and offer competitive rates and flexible terms.',
                image: '/images/mortgage_home.svg',
                path: 'commercial',
            },
            {
                title: 'Re-Mortgage',
                description:
                    'Unlock the potential of your property with our re-mortgage expertise. Our dedicated team tailors solutions to suit your changing needs, offering competitive rates and flexible terms. Trust us to navigate your re-mortgage journey with ease.',
                image: '/images/re_mortgage_home.svg',
                path: 'commercial',
            },
            {
                title: 'Business Loan',
                description:
                    'We offer flexible and tailored business loan services designed to meet the unique financial needs of small and medium enterprises. Trust EthicsFinance Ltd to power your business forward with integrity and efficiency.',
                image: '/images/first_time_buyers_home.svg',
                path: 'commercial',
            },
        ],
        Protection: [
            {
                title: 'Life Insurance',
                description:
                    'We offer comprehensive life insurance services designed to provide financial security and peace of mind. Our policies ensure your loved ones are protected with flexible coverage options tailored to meet your individual needs. We help you safeguard your future and secure the financial well-being of those who matter most.',
                image: '/images/mortgage_home.svg',
                path: 'protections',
            },
            {
                title: 'Critical Illness Cover',
                description:
                    'We offer comprehensive Critical Illness Cover designed to provide financial security during challenging times. Our service covers a wide range of serious illnesses, ensuring that policyholders receive a lump sum payment to help with medical expenses, recovery costs, and maintaining their lifestyle. With a focus on ethical principles and customer care.',
                image: '/images/re_mortgage_home.svg',
                path: 'protections',
            },

            {
                title: 'Residential Building Insurance',
                description:
                    'Protect your home with comprehensive Residential Building Insurance from EthicsFinance Ltd. Our service offers robust coverage against a variety of risks including fire, theft, natural disasters, and accidental damage. Benefit from quick claims processing, expert support, and peace of mind knowing your home is safeguarded by a trusted provider. Secure your investment with EthicsFinance Ltd’s Residential Building Insurance today.',
                image: '/images/first_time_buyers_home.svg',
                path: 'protections',
            },
            {
                title: 'Contents Insurance',
                description:
                    "Protect your home’s interior with EthicsFinance Ltd's comprehensive Building Contents Insurance. Our service covers loss or damage to your belongings caused by theft, fire, water damage, and natural disasters. With flexible coverage options and personalized plans, we ensure that your valuables are safeguarded against unexpected events. Trust EthicsFinance Ltd to provide peace of mind and financial security for your home’s contents.",
                image: '/images/buy_to_let_home.svg',
                path: 'protections',
            },
            {
                title: 'Income & Accident Protection',
                description:
                    "Secure your financial future with EthicsFinance Ltd's Income & Accident Protection service. Our comprehensive coverage ensures peace of mind by providing financial stability in the event of unexpected accidents or income loss. Enjoy benefits such as income replacement, medical expense coverage, and support for rehabilitation. With EthicsFinance Ltd, you can focus on recovery while we handle the rest. Trust us to protect your most valuable asset—your livelihood.",
                image: '/images/buy_to_let_home.svg',
                path: 'protections',
            },
            {
                title: 'Landlord Insurance',
                description:
                    "Protect your rental property investment with EthicsFinance Ltd's comprehensive Landlord Insurance. Our service covers property damage, liability protection, loss of rental income, and more. With tailored policies to suit your needs, rest assured that your property is safeguarded against unforeseen events. Trust EthicsFinance Ltd to provide you with reliable, top-tier insurance solutions for your peace of mind.",
                image: '/images/first_time_buyers_home.svg',
                path: 'protections',
            },
            {
                title: 'Commercial Insurance',
                description:
                    "At EthicsFinance Ltd, we offer comprehensive commercial insurance solutions tailored to protect your business against a wide range of risks. Our services include property insurance, liability coverage, workers' compensation, and specialized industry-specific policies. With a commitment to ethical practices and client-focused service, we ensure that your business has the protection it needs to thrive.",
                image: '/images/re_mortgage_home.svg',
                path: 'protections',
            },
            {
                title: 'Private Medical Insurance',
                description:
                    'We offers comprehensive Private Medical Insurance designed to provide you with the best healthcare services when you need them most. Our insurance plans ensure quick access to high-quality medical care, specialist consultations, and private hospitals. Tailored to meet your unique needs, our coverage includes a wide range of treatments and services, from routine check-ups to advanced surgical procedures.',
                image: '/images/mortgage_home.svg',
                path: 'protections',
            },
        ],
    };

    const textVariants = {
        hidden: { opacity: 0, x: -2000 },
        visible: (i: any) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.4, duration: 0.6, ease: 'easeOut' },
        }),
    };

    const [startIndex, setStartIndex] = useState(0);
    const [visibleItems, setVisibleItems] = useState(1);

    const handleResize = () => {
        if (window.innerWidth >= 1024) {
            setVisibleItems(4);
        } else if (window.innerWidth >= 768) {
            setVisibleItems(3);
        } else {
            setVisibleItems(1);
        }
    };

    useEffect(() => {
        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [selectedCategory]);

    const nextSlide = () => {
        if (startIndex + visibleItems < services[selectedCategory].length) {
            if (window.innerWidth >= 1024) {
                setStartIndex(startIndex + 4);
            } else if (window.innerWidth >= 768) {
                setStartIndex(startIndex + 2);
            } else {
                setStartIndex(startIndex + 1);
            }
        }
    };

    const prevSlide = () => {
        if (window.innerWidth >= 1024) {
            setStartIndex(startIndex - 4);
        } else if (window.innerWidth >= 768) {
            setStartIndex(startIndex - 2);
        } else {
            setStartIndex(startIndex - 1);
        }
    };

    return (
        <div className="w-full">
            {/* Hero Section */}
            <div
                className="h-auto lg:h-[100vh] w-full bg-no-repeat bg-cover bg-center"
                style={{ backgroundImage: `url('images/layout_main.svg')` }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-28 z-10">
                    <div className="flex flex-col gap-6 md:gap-12 w-full md:w-1/2">
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-normal text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Master Your Finances with Smart Strategies
                        </motion.p>

                        <motion.p
                            className="text-sm md:text-lg font-normal text-white w-1/2 md:w-full "
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Take control of your financial future with smart
                            money management strategies. From budgeting to
                            investing, learning how to optimize your finances
                            can help you achieve long-term stability and wealth.
                        </motion.p>

                        <button
                            className="app-secondary-button-fill h-12 w-fit"
                            onClick={() => navigate('/contact')}
                        >
                            Discover More
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 md:px-10 lg:p-20">
                <div className="bg-primary-300 p-2 md:p-4 w-fit text-sm md:text-lg font-medium">
                    ETHICS FINANCE LTD
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left Section */}
                    <div className="w-full lg:w-1/2">
                        <h1 className="font-medium text-2xl md:text-[48px] my-8">
                            We are here to help
                        </h1>
                        <div className="flex gap-2">
                            <div className="bg-[#F5F5F5] mr-2 w-2 overflow-hidden relative rounded-sm">
                                <div className="bg-primary-500 h-[50px] w-2 absolute moving-bar" />
                            </div>
                            <div className="flex flex-col gap-4 pr-12">
                                <p className="font-medium text-sm md:text-lg animated-text">
                                    Ethics Finance Limited, which is committed
                                    to offering ethical and reliable financial
                                    services to its clients.
                                </p>

                                <p className="font-medium text-sm md:text-lg animated-text">
                                    The team of experts aims to help clients
                                    achieve their financial goals through
                                    various financial services.
                                </p>

                                <p className="font-medium text-sm md:text-lg animated-text">
                                    The company values trust and integrity and
                                    aims to build long-term relationships with
                                    its clients based on these principles.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex justify-center gap-2 md:gap-4 w-full lg:w-1/2 px-2 md:px-0">
                        <img
                            src="images/tailored.svg"
                            alt="tailored"
                            className="rounded-md w-28 md:w-44 md:h-auto"
                        />
                        <img
                            src="images/expert.svg"
                            alt="expert"
                            className="rounded-md w-28 md:w-44 md:h-auto"
                        />
                        <img
                            src="images/streamlined.svg"
                            alt="streamlined"
                            className="rounded-md w-28 md:w-44 md:h-auto"
                        />
                    </div>
                </div>
            </div>

            <div>
                <div className="bg-primary-300 h-[120px] md:h-[120px] flex items-center">
                    <p className="px-6 md:px-10 lg:px-20 text-2xl md:text-[36px] font-medium text-primary-500 text-center">
                        Experience you can trust, Service quality you can easily
                        count on
                    </p>
                </div>

                <div className="relative">
                    <div
                        className="h-[300px] sm:h-[300px] md:h-[500px] w-full bg-no-repeat bg-cover flex"
                        style={{
                            backgroundImage: `url('images/layout_two.svg')`,
                        }}
                    >
                        <div className="container m-auto px-4 z-10">
                            <div className="flex flex-col lg:flex-row items-center lg:items-start">
                                {/* Left Section */}
                                <div className="text-white lg:w-[60%] text-center lg:text-left mb-8 lg:mb-0">
                                    <h1 className="text-4xl lg:text-5xl font-medium mb-4">
                                        Mission is to provide <br /> the best
                                        service & <br /> much more
                                    </h1>
                                    <button
                                        className="app-secondary-button-fill h-12 w-fit !bg-white hover:!bg-black mt-12"
                                        // className="mt-4 px-6 py-2 bg-white text-green-700 font-semibold rounded-lg shadow-lg hover:bg-gray-200"
                                    >
                                        Discover More
                                    </button>
                                </div>

                                {/* Right Section */}
                                <div className="lg:w-[40%] hidden md:flex flex-col items-center lg:items-start">
                                    <h2 className="text-5xl text-white font-medium mb-8">
                                        How we work
                                    </h2>
                                    <ul className="md:space-y-3 lg:space-y-6 ">
                                        <li className="flex  items-center text-white">
                                            <img
                                                src="images/consult.svg"
                                                alt="consult"
                                                className="mr-4"
                                            />
                                            <span className="text-xl font-medium">
                                                Consult with Team
                                            </span>
                                        </li>
                                        <li className="flex items-center text-white ">
                                            <img
                                                src="images/plan.svg"
                                                alt="plan"
                                                className=" mr-4"
                                            />
                                            <span className="text-xl font-medium">
                                                We Make a Plan
                                            </span>
                                        </li>
                                        <li className="flex items-center text-white">
                                            <img
                                                src="images/success.svg"
                                                alt="success"
                                                className="mr-4"
                                            />
                                            <span className="text-xl font-medium">
                                                Enjoy the Success
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="green-linear h-[300px] sm:h-[300px] md:h-[500px]" />
                </div>
            </div>

            <div className="px-4 md:px-10 lg:px-20 py-10">
                {/* Header Section */}
                <h1 className="text-[48px] font-medium mb-6">Our Service</h1>

                {/* Tabs */}
                <div className="flex flex-row md:flex-row md:gap-10 bg-primary-300 rounded mb-6 w-full p-1 md:w-[600px] md:me-10 md:overflow-auto">
                    {(
                        [
                            'Residential',
                            'Commercial',
                            'Protection',
                        ] as Category[]
                    ).map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 text-sm md:text-2xl rounded ${
                                selectedCategory === category
                                    ? 'text-black bg-white'
                                    : 'text-gray-500 hover:text-primary-400'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Service Cards */}
                <div className="relative flex items-center">
                    <button
                        className="absolute -left-5 z-10 p-2 md:p-4 bg-white text-[#F19983] rounded-full shadow-md hover:bg-gray-100"
                        onClick={prevSlide}
                        disabled={startIndex === 0}
                        style={{
                            visibility: startIndex === 0 ? 'hidden' : 'visible',
                        }}
                    >
                        <TiMediaPlayReverse
                            size={28}
                            className="text-primary-400"
                        />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12 mb-10 justify-around w-full">
                        {services[selectedCategory]
                            .slice(startIndex, startIndex + visibleItems)
                            .map((card, idx) => (
                                <div
                                    key={idx}
                                    className="border border-[#D2D2D2] rounded-lg p-4 flex flex-col hover:bg-primary-300 hover:border-0 bg-white duration-500 ease-linear"
                                >
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="h-40 w-full object-cover rounded-lg mb-4"
                                    />
                                    <a
                                        href={card.path}
                                        className="text-lg mb-2 text-[#202124] hover:text-black"
                                    >
                                        {card.title}
                                    </a>
                                    <p className="text-base text-[#20212499] mb-4 line-clamp-3">
                                        {card.description}
                                    </p>
                                    <a
                                        href={card.path}
                                        className="text-primary-400 font-medium mt-auto ml-auto hover:text-primary-500"
                                    >
                                        Read More →
                                    </a>
                                </div>
                            ))}
                    </div>

                    <button
                        className="absolute -right-5 z-10 p-2 md:p-4 bg-white text-[#F19983] rounded-full shadow-md hover:bg-gray-100"
                        onClick={nextSlide}
                        disabled={
                            startIndex + visibleItems >=
                            services[selectedCategory].length
                        }
                        style={{
                            visibility:
                                startIndex + visibleItems >=
                                services[selectedCategory].length
                                    ? 'hidden'
                                    : 'visible',
                        }}
                    >
                        <TiMediaPlay size={28} className="text-primary-400" />
                    </button>
                </div>
            </div>
            {/* Determine Your Payments Section */}
            {/* <div className="w-full bg-[#267F4C] mb-10 md:flex items-center justify-between px-4 md:10 lg:px-20 py-10">
                <h1 className="text-2xl md:text-5xl text-white font-medium">
                    Determine Your Payments
                </h1>
                <p className="text-sm md:text-base text-white w-full md:w-1/2 md:px-28">
                    Ethics Finance Limited, which is committed to offering
                    ethical and reliable financial services to its clients.
                </p>
            </div> */}
            {/* Form */}
            {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 px-4 md:px-10 lg:px-20 mb-10">
                <div>
                    <h2 className="text-xl font-medium mb-4">
                        Determine Your Payments
                    </h2>

                    <form className="space-y-4">
                        <div>
                            <SelectField
                                lable="Mortgage Purpose"
                                id="loanType"
                                defaultValue="home-loan"
                                options={[
                                    { value: 'Home Loan', id: 'home-loan' },
                                    { value: 'Car Loan', id: 'car-loan' },
                                ]}
                            />
                        </div>

                        <div>
                            <label className="block font-normal mb-2 text-base">
                                Enter Your Payment
                            </label>
                            <div className="border border-[#C0C0C0] rounded overflow-hidden bg-[#F5F5F780] w-full flex">
                                <div className="m-auto py-3 px-4 bg-[#F5F5F5] text-xl border-r-[1px] border-[#C0C0C0]">
                                    ₹
                                </div>
                                <input
                                    type="text"
                                    placeholder="500,000"
                                    className="w-full border-none font-normal text-base text-[#202124] bg-[#F5F5F780] p-3"
                                />
                            </div>
                        </div>

                        <div>
                            <p className="text-[#727272] text-sm">
                                Down Payment (If down payment is 0, use Mortgage
                                Renewal Calculator)
                            </p>
                        </div>

                        <div className="!mt-10">
                            <p className="text-4xl font-semibold">₹25,000</p>
                        </div>

                        <div className="flex gap-4 !my-6">
                            <button className="bg-gray-100 rounded-md py-2 px-4 w-fit">
                                Minimum 5%
                            </button>
                            <button className="bg-gray-100 rounded-md py-2 px-4 w-fit">
                                20%
                            </button>
                            <button className="bg-gray-100 rounded-md py-2 px-4 w-fit">
                                Custom
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <SelectField
                                lable="Mortgage Term"
                                id="mortgageTerm"
                                defaultValue="5"
                                options={[
                                    { value: '5 Years Fixed', id: '5' },
                                    { value: '10 Years Fixed', id: '10' },
                                ]}
                            />
                            <div>
                                <label className="block font-normal mb-2 text-base">
                                    Mortgage Rate
                                </label>
                                <div className="border border-[#C0C0C0] rounded overflow-hidden bg-[#F5F5F780] w-full flex">
                                    <input
                                        type="text"
                                        placeholder="500,000"
                                        className="w-full border-none font-normal text-base text-[#202124] bg-[#F5F5F780] p-3"
                                    />
                                    <div className="m-auto py-3 px-4 bg-[#F5F5F5] font-bold text-xl border-l-[1px] border-[#C0C0C0]">
                                        %
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <SelectField
                                lable="Payment Frequency"
                                id="paymentFrequency"
                                defaultValue="monthly"
                                options={[
                                    { value: 'Monthly', id: 'monthly' },
                                    { value: 'Quarterly', id: 'quarterly' },
                                    { value: 'Yearly', id: 'yearly' },
                                ]}
                            />
                            <SelectField
                                lable="Amortization Period"
                                id="amortizationPeriod"
                                defaultValue="25"
                                options={[
                                    { value: '25 Years', id: '25' },
                                    { value: '30 Years', id: '30' },
                                ]}
                            />
                        </div>
                    </form>
                </div>

                
                <div className="flex flex-col shadow-xs border rounded-lg shadow px-8 lg:px-16 pt-12 pb-8 bg-[#F5F5F780] border-[#C0C0C0]">
                    <p className="text-xl font-medium pb-8">Payments of</p>
                    <p className="font-black text-6xl text-primary-400 pb-12">
                        ₹2,649
                    </p>
                    <ul className="text-sm text-[#202124] space-y-8 mb-6">
                        <li className="flex justify-between text-xl">
                            Required mortgage insurance:{' '}
                            <span className="text-2xl font-semibold">
                                ₹19,000
                            </span>
                        </li>
                        <li className="flex justify-between text-xl">
                            Total mortgage required:{' '}
                            <span className="text-2xl font-semibold">
                                ₹494,000
                            </span>
                        </li>
                        <li className="flex justify-between text-xl">
                            Interest paid over term:{' '}
                            <span className="text-2xl font-semibold">
                                ₹96,438
                            </span>
                        </li>
                        <li className="flex justify-between text-xl">
                            Principal paid over term:{' '}
                            <span className="text-2xl font-semibold">
                                ₹62,542
                            </span>
                        </li>
                        <li className="flex justify-between text-xl">
                            Balance at end of term:{' '}
                            <span className="text-2xl font-semibold">
                                ₹431,457
                            </span>
                        </li>
                    </ul>
                    <button className="w-fit  bg-primary-400 text-white rounded-sm py-3 px-8 mt-auto mx-auto">
                        Apply Now
                    </button>
                </div>
            </div> */}

            <div className="bg-[#1C1C1C] text-white pt-12 px-6 md:px-10 lg:px-20">
                <div>
                    <h1 className="text-3xl md:text-5xl font-medium mb-6">
                        Trusted Commercial
                    </h1>
                    <h1 className="text-3xl md:text-5xl font-medium">
                        Consulting & Finance Broker
                    </h1>
                </div>

                <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-fit overflow-auto">
                    {[
                        { title: '10+', subtitle: 'Experience' },
                        { title: '15+', subtitle: 'Convenience' },
                        { title: '50+', subtitle: 'Professional' },
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="bg-primary-500 text-white p-6 rounded-[10px] shadow-lg w-auto lg:w-[354px]"
                        >
                            <h2 className="text-5xl font-normal text-primary-300">
                                {stat.title}
                            </h2>
                            <p className="text-2xl mt-2 text-primary-300">
                                {stat.subtitle}
                            </p>
                            <p className="text-base mt-4">
                                Over 200 satisfied clients trust our expertise
                                and exceptional services.
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Call-to-Action Section */}
            <div className="bg-primary-300 py-10 px-6 md:px-10 lg:px-20 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
                <div className="text-4xl">
                    Get your <span className="text-primary-500">FREE</span>
                    <br />
                    financial advice
                </div>
                <div className="mt-4 md:mt-0">
                    <p className="text-4xl text-primary-500">0190 8046 306</p>
                    <p className="text-2xl mt-1">info@ethicsfinance.co.uk</p>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="py-24 px-6 md:px-10 lg:px-20">
                <div className="mb-8">
                    <div className="bg-primary-300 p-2 md:p-4 w-fit text-sm md:text-lg font-medium mb-8">
                        Our Testimonials
                    </div>
                    <h2 className="text-2xl md:text-5xl font-medium">
                        What our customer
                        <br />
                        says about us
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {Array(3)
                        .fill(0)
                        .map((_, index) => (
                            <div
                                key={index}
                                className="bg-[#F5F5F766] p-6 rounded-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src="images/pandian.svg"
                                        alt="Customer"
                                        className="w-12 h-12 rounded-full"
                                    />
                                    <div>
                                        <p className="text-lg font-medium">
                                            Pandian S
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Customer
                                        </p>
                                    </div>
                                </div>
                                <p className="mt-4 text-gray-700">
                                    “Refinancing our mortgage with Ethics
                                    Finance was incredibly easy. Their
                                    knowledgeable staff found us a lower
                                    interest rate, saving us hundreds each
                                    month. I highly recommend their services to
                                    anyone looking to refinance.”
                                </p>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
