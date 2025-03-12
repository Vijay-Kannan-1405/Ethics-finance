import { AnimatePresence, motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const HomeHero = () => {
    const content = [
        {
            heading: 'Master Your Finances with Smart Strategies',
            description:
                'Take control of your financial future with smart money management strategies. From budgeting to investing, learning how to optimize your finances can help you achieve long-term stability and wealth.',
            image: '/images/homeheromain1.svg',
        },
        {
            heading: 'Discover Your Perfect Home',
            description:
                'Find the ideal home that suits your needs and lifestyle. Browse through a variety of properties, from cozy apartments to spacious family homes, in prime locations.',
            image: '/images/homeheromain2.svg',
        },
        {
            heading: 'Smart Investments in Real Estate',
            description:
                'Unlock the potential of real estate investments. Learn how to make informed decisions on properties that offer high returns and long-term value.',
            image: '/images/homeheromain3.svg',
        },
        {
            heading: 'Simplify Your Buying & Selling Experience',
            description:
                'With expert guidance and seamless processes, buying or selling a property has never been easier. Get the best deals with transparency and efficiency.',
            image: '/images/homeheromain4.svg',
        },
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % content.length);
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    const textVariants = {
        hidden: { opacity: 0, x: -200 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
        exit: {
            opacity: 0,
            x: -200,
            transition: { duration: 0.6, ease: 'easeIn' },
        },
    };

    const imageVariants = {
        hidden: { opacity: 0, x: 200, scale: 0.9 },
        visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
        exit: {
            opacity: 0,
            x: 200,
            scale: 0.9,
            transition: { duration: 0.6, ease: 'easeIn' },
        },
    };

    return (
        <motion.div
            className="h-[60vh] md:h-[55vh] lg:h-[100vh] w-full bg-no-repeat bg-cover bg-[#001C6A]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            {content.map((c) => (
                <img src={c.image} hidden />
            ))}
            <div className="px-5 md:px-10 lg:px-20 z-10 flex justify-between items-center ">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        className="flex flex-col gap-6 md:gap-12 w-full lg:w-1/2 pt-10"
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <p className="text-4xl md:text-[72px]/[82px] font-normal text-white select-none">
                            {content[index].heading}
                        </p>
                        <p className="text-sm md:text-lg font-normal text-white w-full">
                            {content[index].description}
                        </p>
                        <a
                            className="app-secondary-button-fill !bg-[#F0B72C] h-12 w-fit"
                            href="/contact"
                        >
                            Discover More
                        </a>
                    </motion.div>
                </AnimatePresence>

                <div className="hidden lg:flex w-1/2 h-[100vh] relative overflow-hidden inset-0">
                    <AnimatePresence mode="wait">
                        <motion.img
                            src={content[index].image}
                            alt="Main Image"
                            className="absolute -bottom-[68px] right-0 z-10 w-auto h-auto"
                            key={index}
                            variants={imageVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        />
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default HomeHero;
