import { motion } from 'framer-motion';
import React from 'react';

interface Props {
    title: string;
    button: string;
}
const ParallexContent: React.FC<Props> = ({ title, button }) => {
    return (
        <div className="w-full">
            <div
                className="relative h-[100vh] md:h-[60vh] lg:h-[100vh]  w-full bg-no-repeat bg-cover bg-center flex bg-fixed"
                style={{
                    backgroundImage: `url('images/layout_two.svg')`,
                }}
            >
                <div className="absolute inset-0 m-10 lg:m-20 z-10">
                    <div className="flex flex-col items-center lg:flex-row lg:items-start lg:mt-20">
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
                            <h1 className="text-3xl sm:text-4xl md:text-[48px]/[60px] font-medium mb-4 lg:w-[500px]">
                                {title}
                            </h1>
                            <div className="flex items-center justify-center lg:justify-start">
                                <motion.a
                                    href="/contact"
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
                                    {button}
                                </motion.a>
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
                                        img: '/images/parallexicon1.svg',
                                        text: 'Consult with Team',
                                    },
                                    {
                                        img: '/images/parallexicon2.svg',
                                        text: 'We Make a Plan',
                                    },
                                    {
                                        img: '/images/parallexicon3.svg',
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
                <div className="absolute inset-0 blue-linear"></div>
            </div>
        </div>
    );
};

export default ParallexContent;
