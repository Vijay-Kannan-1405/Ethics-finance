import { AnimatePresence, motion, spring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import TestimonialsCarousel from 'src/app/components/testimonals';

const Home = () => {
    const navigate = useNavigate();

    type Category = 'Residential' | 'Commercial' | 'Protection';
    const categories = ['Residential', 'Commercial', 'Protection'];
    const [direction, setDirection] = useState<'left' | 'right'>('right');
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
                image: '/images/commercialhome1.svg',
                path: 'commercial',
            },
            {
                title: 'Re-Mortgage',
                description:
                    'Unlock the potential of your property with our re-mortgage expertise. Our dedicated team tailors solutions to suit your changing needs, offering competitive rates and flexible terms. Trust us to navigate your re-mortgage journey with ease.',
                image: '/images/commercialhome2.svg',
                path: 'commercial',
            },
            {
                title: 'Business Loan',
                description:
                    'We offer flexible and tailored business loan services designed to meet the unique financial needs of small and medium enterprises. Trust EthicsFinance Ltd to power your business forward with integrity and efficiency.',
                image: '/images/commercialhome3.svg',
                path: 'commercial',
            },
        ],
        Protection: [
            {
                title: 'Life Insurance',
                description:
                    'We offer comprehensive life insurance services designed to provide financial security and peace of mind. Our policies ensure your loved ones are protected with flexible coverage options tailored to meet your individual needs. We help you safeguard your future and secure the financial well-being of those who matter most.',
                image: '/images/protectionhome1.svg',
                path: 'protections',
            },
            {
                title: 'Critical Illness Cover',
                description:
                    'We offer comprehensive Critical Illness Cover designed to provide financial security during challenging times. Our service covers a wide range of serious illnesses, ensuring that policyholders receive a lump sum payment to help with medical expenses, recovery costs, and maintaining their lifestyle. With a focus on ethical principles and customer care.',
                image: '/images/protectionhome2.svg',
                path: 'protections',
            },
            {
                title: 'Residential Building Insurance',
                description:
                    'Protect your home with comprehensive Residential Building Insurance from EthicsFinance Ltd. Our service offers robust coverage against a variety of risks including fire, theft, natural disasters, and accidental damage. Benefit from quick claims processing, expert support, and peace of mind knowing your home is safeguarded by a trusted provider. Secure your investment with EthicsFinance Ltd’s Residential Building Insurance today.',
                image: '/images/protectionhome3.svg',
                path: 'protections',
            },
            {
                title: 'Contents Insurance',
                description:
                    "Protect your home’s interior with EthicsFinance Ltd's comprehensive Building Contents Insurance. Our service covers loss or damage to your belongings caused by theft, fire, water damage, and natural disasters. With flexible coverage options and personalized plans, we ensure that your valuables are safeguarded against unexpected events. Trust EthicsFinance Ltd to provide peace of mind and financial security for your home’s contents.",
                image: '/images/protectionhome4.svg',
                path: 'protections',
            },
            {
                title: 'Income & Accident Protection',
                description:
                    "Secure your financial future with EthicsFinance Ltd's Income & Accident Protection service. Our comprehensive coverage ensures peace of mind by providing financial stability in the event of unexpected accidents or income loss. Enjoy benefits such as income replacement, medical expense coverage, and support for rehabilitation. With EthicsFinance Ltd, you can focus on recovery while we handle the rest. Trust us to protect your most valuable asset—your livelihood.",
                image: '/images/protectionhome5.svg',
                path: 'protections',
            },
            {
                title: 'Landlord Insurance',
                description:
                    "Protect your rental property investment with EthicsFinance Ltd's comprehensive Landlord Insurance. Our service covers property damage, liability protection, loss of rental income, and more. With tailored policies to suit your needs, rest assured that your property is safeguarded against unforeseen events. Trust EthicsFinance Ltd to provide you with reliable, top-tier insurance solutions for your peace of mind.",
                image: '/images/protectionhome6.svg',
                path: 'protections',
            },
            {
                title: 'Commercial Insurance',
                description:
                    "At EthicsFinance Ltd, we offer comprehensive commercial insurance solutions tailored to protect your business against a wide range of risks. Our services include property insurance, liability coverage, workers' compensation, and specialized industry-specific policies. With a commitment to ethical practices and client-focused service, we ensure that your business has the protection it needs to thrive.",
                image: '/images/protectionhome7.svg',
                path: 'protections',
            },
            {
                title: 'Private Medical Insurance',
                description:
                    'We offers comprehensive Private Medical Insurance designed to provide you with the best healthcare services when you need them most. Our insurance plans ensure quick access to high-quality medical care, specialist consultations, and private hospitals. Tailored to meet your unique needs, our coverage includes a wide range of treatments and services, from routine check-ups to advanced surgical procedures.',
                image: '/images/protectionhome8.svg',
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
                setDirection('right');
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
            setDirection('left');
            setStartIndex(startIndex - 4);
        } else if (window.innerWidth >= 768) {
            setStartIndex(startIndex - 2);
        } else {
            setStartIndex(startIndex - 1);
        }
    };

    const changeCategory = (category: string) => {
        if (['Residential', 'Commercial', 'Protection'].includes(category)) {
            setDirection('right');
            setSelectedCategory(category as Category);
            setStartIndex(0);
        }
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
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-full overflow-hidden"
        >
            {/* Hero Section */}
            <motion.div
                className="h-auto lg:h-[100vh] w-full bg-no-repeat bg-cover"
                style={{ backgroundImage: `url('images/homepageimage.svg')` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-20 z-10">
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
                            className="text-sm md:text-lg font-normal text-white w-full "
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Take control of your financial future with smart
                            money management strategies. From budgeting to
                            investing, learning how to optimize your finances
                            can help you achieve long-term stability and wealth.
                        </motion.p>

                        <motion.button
                            className="app-secondary-button-fill !bg-[#F0B72C] h-12 w-fit"
                            onClick={() => navigate('/contact')}
                        >
                            Discover More
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* Content Section */}
            <motion.div
                className="p-6 md:px-10 lg:p-16"
                initial={{ opacity: 0, y: 90 }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                    transition: { type: 'spring', stiffness: 80, damping: 10 },
                }}
                viewport={{ once: true, amount: 0.2 }}
            >
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Left Section */}
                    <div className="w-full md:w-1/2">
                        <motion.div
                            className="bg-[#F0B72C1A] p-2 md:p-4 w-fit text-sm md:text-lg font-medium text-[#001C6A]"
                            initial={{ opacity: 0, x: -200 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                type: 'spring',
                                stiffness: 100,
                                damping: 12,
                            }}
                        >
                            ETHICS FINANCE LTD
                        </motion.div>
                        <h1 className="font-medium text-2xl md:text-4xl mb-8 mt-4 text-[#020817]">
                            We are here to help
                        </h1>
                        <div className="flex gap-2">
                            <div className="bg-[#F5F5F5] mr-2 w-2 overflow-hidden relative rounded-sm">
                                <div className="bg-[#F0B72C] h-[50px] w-2 absolute moving-bar" />
                            </div>
                            <div className="flex flex-col gap-4 text-[#4B5563]">
                                <motion.p
                                    className="font-medium text-sm md:text-base animated-text"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 1 }}
                                >
                                    Ethics Finance Limited, which is committed
                                    to offering ethical and reliable financial
                                    services to its clients.
                                </motion.p>
                                <motion.p
                                    className="font-medium text-sm md:text-base animated-text"
                                    initial={{ opacity: 0 }}
                                    whileInView={{
                                        opacity: 1,
                                        transition: { delay: 0.4, duration: 1 },
                                    }}
                                >
                                    The team of experts aims to help clients
                                    achieve their financial goals through
                                    various financial services.
                                </motion.p>
                                <motion.p
                                    className="font-medium text-sm md:text-base animated-text"
                                    initial={{ opacity: 0 }}
                                    whileInView={{
                                        opacity: 1,
                                        transition: { delay: 0.6, duration: 1 },
                                    }}
                                >
                                    The company values trust and integrity and
                                    aims to build long-term relationships with
                                    its clients based on these principles.
                                </motion.p>
                            </div>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex justify-end gap-2 md:gap-4 w-full lg:w-1/2 md:px-0">
                        <motion.img
                            src="https://img.freepik.com/premium-photo/business-people-laptop-celebration-winning-promotion-bonus-teamwork-office-group-excited-happy-employees-team-victory-achievement-meeting-success-by-computer_590464-162151.jpg"
                            alt="Images for Home"
                            className="rounded-xl"
                            // whileHover={{ scale: 1.05 }}
                            // transition={{ type: "spring", stiffness: 100, damping: 10 }}
                        />
                    </div>
                </div>

                {/* Feature Boxes */}
                <div className="grid md:grid-cols-3 gap-5 mt-10">
                    {[
                        {
                            img: '/images/help1.svg',
                            title: 'Tailored Solutions',
                            text: 'Customized financial strategies that match your unique needs and goals.',
                        },
                        {
                            img: '/images/help2.svg',
                            title: 'Expert Guidance',
                            text: 'Ethics Finance Limited, which is committed to offering ethical and reliable financial services to its clients.',
                        },
                        {
                            img: '/images/help3.svg',
                            title: 'Streamlined Process',
                            text: 'Ethics Finance Limited, which is committed to offering ethical and reliable financial services to its clients.',
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="p-5 bg-[#001C6A] rounded-md space-y-2"
                            // whileHover={{ scale: 1.02 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            initial={{ opacity: 0, y: 50 }}
                            transition={{
                                type: 'spring',
                                stiffness: 80,
                                damping: 8,
                                delay: index * 0.3,
                            }}
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            <img
                                src={item.img}
                                alt="icon"
                                className="size-16"
                            />
                            <h3 className="text-white font-medium text-[20px]">
                                {item.title}
                            </h3>
                            <p className="text-[#F0FDF4CC]">{item.text}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <div className="bg-[#F0B72C] h-[120px] md:h-[120px] flex items-center">
                    <motion.p
                        className="px-6 md:px-10 lg:px-20 text-2xl md:text-[32px] font-medium text-primary-500 text-center"
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 80,
                            damping: 10,
                            delay: 0.3,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        Experience you can trust, Service quality you can easily
                        count on
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Background Section */}
                    <motion.div
                        className="h-[100vh] w-full bg-no-repeat bg-cover bg-center flex bg-fixed"
                        style={{
                            backgroundImage: `url('images/layout_two.svg')`,
                        }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        viewport={{ once: true }}
                    >
                        <div className="container m-auto px-4 z-10">
                            <div className="flex flex-col items-center lg:flex-row lg:items-start">
                                {/* Left Section */}
                                <motion.div
                                    className="text-white w-full lg:w-[60%] text-center lg:text-left mb-6 lg:mb-0 px-4"
                                    initial={{ opacity: 0, x: -100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 80,
                                        damping: 10,
                                    }}
                                    viewport={{ once: true }}
                                >
                                    <h1 className="text-3xl sm:text-4xl md:text-[48px]/[60px] font-medium mb-4">
                                        Mission is to provide <br /> the best
                                        service & <br />
                                        much more
                                    </h1>
                                    <div className="flex items-center justify-center md:justify-start">
                                        <motion.button
                                            className="app-secondary-button-fill text-center h-12 w-fit !bg-white hover:!bg-black mt-6 sm:mt-12 px-6"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: 0.3,
                                                duration: 0.5,
                                            }}
                                            viewport={{ once: true }}
                                        >
                                            Discover More
                                        </motion.button>
                                    </div>
                                </motion.div>

                                {/* Right Section  */}
                                <motion.div
                                    className="w-full lg:w-[40%] flex flex-col items-center lg:items-start mt-6 lg:mt-0"
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.8,
                                        ease: 'easeOut',
                                    }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="text-4xl sm:text-5xl text-white font-medium mb-6">
                                        How we work
                                    </h2>
                                    <ul className="space-y-3 sm:space-y-4 lg:space-y-6 px-4">
                                        {[
                                            {
                                                img: 'images/consult.svg',
                                                text: 'Consult with Team',
                                            },
                                            {
                                                img: 'images/plan.svg',
                                                text: 'We Make a Plan',
                                            },
                                            {
                                                img: 'images/success.svg',
                                                text: 'Enjoy the Success',
                                            },
                                        ].map((item, index) => (
                                            <motion.li
                                                key={index}
                                                className="flex items-center text-white"
                                                initial={{ opacity: 0, x: 50 }}
                                                whileInView={{
                                                    opacity: 1,
                                                    x: 0,
                                                }}
                                                transition={{
                                                    delay: index * 0.2,
                                                    duration: 0.5,
                                                }}
                                                viewport={{ once: true }}
                                            >
                                                <img
                                                    src={item.img}
                                                    alt="icon"
                                                    className="w-8 h-8 mr-3 sm:mr-4"
                                                />
                                                <span className="text-lg sm:text-xl font-medium">
                                                    {item.text}
                                                </span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                    {/* color for the image */}
                    <div className="blue-linear h-[100vh]" />
                </div>
            </motion.div>

            <motion.div
                className="px-4 md:px-10 lg:px-20 py-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 80, damping: 10 }}
                viewport={{ once: true }}
            >
                {/* Header */}
                <motion.h1
                    className="text-4xl font-medium mb-6 text-[#020817]"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 12 }}
                    viewport={{ once: true }}
                >
                    Our Service
                </motion.h1>

                {/* Tabs */}
                <div className="flex flex-row md:flex-row gap-0 md:gap-0 bg-[#f1f5f9] rounded w-full p-1 md:w-[420px] md:overflow-auto">
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            onClick={() => changeCategory(category)}
                            className={`px-4 md:px-6 py-2 text-sm md:text-base rounded font-medium transition-all duration-200 ease-linear ${
                                selectedCategory === category
                                    ? '!text-[#001C6A] !bg-white'
                                    : 'text-gray-500 '
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.8 }}
                        >
                            {category}
                        </motion.button>
                    ))}
                </div>

                {/* Service Cards */}
                <div className="relative flex items-center">
                    {/* Left Button */}
                    <motion.button
                        className="absolute -left-5 z-10 p-2 md:p-4 bg-white text-[#F19983] rounded-full shadow-md hover:bg-gray-100"
                        onClick={prevSlide}
                        disabled={startIndex === 0}
                        style={{
                            visibility: startIndex === 0 ? 'hidden' : 'visible',
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FaChevronLeft size={28} className="text-[#001C6A]" />
                    </motion.button>

                    {/* Animated Service Cards */}
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={`${selectedCategory}-${startIndex}`}
                            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12 mb-10 justify-around w-full px-5 md:px-0"
                            initial={{
                                opacity: 1,
                                x: direction === 'right' ? '100vw' : '-100vw',
                            }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{
                                opacity: 1,
                                x: direction === 'right' ? '-100vw' : '100vw',
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            {services[selectedCategory]
                                .slice(startIndex, startIndex + visibleItems)
                                .map((card, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="border border-[#D2D2D2] rounded-lg p-4 flex flex-col hover:bg-[#F0B72C4D] hover:border-[#F0B72C4D] bg-white duration-200 ease-linear"
                                        initial={{ opacity: 0, y: 50 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.5,
                                            delay: idx * 0.2,
                                        }}
                                        viewport={{ once: true }}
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
                                            className="text-black font-medium mt-auto ml-auto hover:text-[#001C6A]"
                                        >
                                            Read More →
                                        </a>
                                    </motion.div>
                                ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* Right Button */}
                    <motion.button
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
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FaChevronRight size={28} className="text-[#001C6A]" />
                    </motion.button>
                </div>
            </motion.div>

            <motion.div
                className="bg-[#1C1C1C] text-white pt-12 px-6 md:px-10 lg:px-20"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 12 }}
                    viewport={{ once: true }}
                >
                    <h1 className="text-[26px] md:text-5xl font-medium mb-6">
                        Trusted Commercial
                    </h1>
                    <h1 className="text-[26px] md:text-5xl font-medium">
                        Consulting & Finance Broker
                    </h1>
                </motion.div>

                <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-fit overflow-hidden">
                    {[
                        { title: '10+', subtitle: 'Experience' },
                        { title: '15+', subtitle: 'Convenience' },
                        { title: '50+', subtitle: 'Professional' },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            className="bg-[#F0B72C] text-white p-6 rounded-[10px] shadow-lg w-auto lg:w-[354px]"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.2,
                            }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-5xl font-normal text-[#002642]">
                                {stat.title}
                            </h2>
                            <p className="text-2xl mt-2 text-[#002642]">
                                {stat.subtitle}
                            </p>
                            <p className="text-base mt-4 text-black">
                                Over 200 satisfied clients trust our expertise
                                and exceptional services.
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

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

            {/* Testimonials Section */}
            <TestimonialsCarousel />
        </motion.div>
    );
};

export default Home;
