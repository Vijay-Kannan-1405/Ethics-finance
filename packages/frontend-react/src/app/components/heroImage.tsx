import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import React from 'react';
// Define types for property types data
interface PropertyTypes {
    [key: string]: { name: string };
}

// Define props type for the Heroimage component
interface HeroimageProps {
    propertyTypes: PropertyTypes;
    activeTab: string;
    typeName: string;
}

const images = [
    'images/secondaryimage.svg',
    'images/residentialhome2.webp',
    'images/residentialhome4.webp',
    'images/residentialhome3.webp',
];

const Heroimage: React.FC<HeroimageProps> = ({
    typeName,
    propertyTypes,
    activeTab,
}) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[40vh] lg:h-[60vh] overflow-hidden bg-[#001C6A]">
            {/* Image Transition with Zoom-In Effect */}
            {images.map((img, i) => (
                <motion.img
                    key={i}
                    src={img}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    initial={{ opacity: 0, scale: 1 }}
                    animate={
                        index === i
                            ? { opacity: 1, scale: 1.1 }
                            : { opacity: 0, scale: 1 }
                    }
                    transition={{ duration: 3, ease: 'easeOut' }}
                />
            ))}

            <div className="absolute inset-0 blue-linear"></div>

            <div className="px-5 py-12 md:px-10 lg:px-20 lg:pt-20 absolute inset-0 z-20">
                <div className="flex flex-col gap-6 md:gap-12 sm:w-full md:w-full">
                    <div className="flex">
                        <p className="text-base md:text-xl text-white font-medium">
                            Home
                        </p>
                        <p className="text-base md:text-xl text-white font-medium mx-4">
                            |
                        </p>
                        <p className="text-base md:text-xl text-white font-medium">
                            {typeName || 'Protections'}
                        </p>
                        <p className="text-base md:text-xl text-white font-medium mx-4">
                            |
                        </p>
                        <p className="text-base md:text-xl text-white font-medium">
                            {propertyTypes?.[activeTab]?.name || ''}
                        </p>
                    </div>

                    <motion.p
                        className="text-4xl md:text-6xl font-medium text-white"
                        initial={{ opacity: 0, x: -200 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        {typeName} {propertyTypes?.[activeTab]?.name || ''}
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
    );
};

export default Heroimage;
