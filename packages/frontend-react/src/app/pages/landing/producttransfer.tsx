import { motion } from 'framer-motion';
import BackToTop from 'src/app/components/backToTopButton';
import Heroimage from 'src/app/components/heroImage';
import ParallexContent from 'src/app/components/parallexContent';
import TestimonialsCarousel from 'src/app/components/testimonals';

const ProductTransfer = () => {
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

    const fakeType = {};

    return (
        <motion.div
            className="w-full"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
        >
            <Heroimage
                typeName="ProductTransfer"
                propertyTypes={fakeType}
                activeTab={''}
            />
            <div className="px-2 md:px-10 lg:px-20 mt-20">
                <div className="w-full border border-[#7C7C7C] rounded-xl h-fit flex flex-col md:flex-col lg:flex-row px-3 py-5 md:p-10 lg:p-20 bg-[#F5F5F780]">
                    <div className="w-full lg:w-[60%] h-fit pe-3 lg:pe-5">
                        <div>
                            <h1 className="text-2xl bg-[#F0B72C1A] text-[#001C6A] inline-block p-2 font-medium">
                                ETHICS FINANCE LTD
                            </h1>
                            <h1 className="text-4xl font-medium mt-5 text-[#202124] ">
                                Please complete the form below
                            </h1>
                            <p className="text-[#202124] text-base mt-3">
                                {' '}
                                We will guide you through the process of
                                transferring your mortgage product to ensure you
                                get the best terms tailored to your needs.
                            </p>
                            <form className="flex flex-col mt-5 lg:pe-5">
                                <div>
                                    <div className="flex flex-col">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex mt-3 space-x-2 md:space-x-5 w-full">
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                First Name
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Surname
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Email Id
                                        </label>
                                        <input
                                            type="email"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex mt-3 space-x-2 md:space-x-5 w-full">
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Phone Number
                                            </label>
                                            <input
                                                type="number"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Date of Birth
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none "
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-10">
                                    <h1 className="text-4xl font-medium mt-5 text-[#202124] mb-5">
                                        Current Living Address
                                    </h1>
                                    <div className="flex flex-col">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Address 1
                                        </label>
                                        <input
                                            type="text"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Address 2
                                        </label>
                                        <input
                                            type="text"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex mt-3 space-x-2 md:space-x-5 w-full">
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Town
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Country
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Postcode
                                        </label>
                                        <input
                                            type="email"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col md:flex-row mt-3 space-y-3 md:space-y-0 space-x-0 md:space-x-5 w-full">
                                        <div className="flex flex-col md:w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Years at current address
                                            </label>
                                            <input
                                                type="number"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                        <div className="flex flex-col md:w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Months at current address
                                            </label>
                                            <input
                                                type="number"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none "
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-10">
                                    <h1 className="text-4xl font-medium mt-5 text-[#202124] mb-5">
                                        Product Transfer Address
                                    </h1>
                                    <div className="my-7 flex items-center space-x-3">
                                        <input
                                            type="checkbox"
                                            className="size-7"
                                        />
                                        <p>Same as the living address</p>
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Address 1
                                        </label>
                                        <input
                                            type="text"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Address 2
                                        </label>
                                        <input
                                            type="text"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex mt-3 space-x-2 md:space-x-5 w-full">
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Town
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                        <div className="flex flex-col w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Country
                                            </label>
                                            <input
                                                type="text"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                            Postcode
                                        </label>
                                        <input
                                            type="email"
                                            className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                        />
                                    </div>
                                    <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 mt-3 space-x-0 md:space-x-5 w-full">
                                        <div className="flex flex-col md:w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Mortgage account number
                                            </label>
                                            <input
                                                type="number"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none"
                                            />
                                        </div>
                                        <div className="flex flex-col md:w-1/2">
                                            <label className="text-sm md:text-lg mb-2 text-[#202124CC]">
                                                Mortgage balance
                                            </label>
                                            <input
                                                type="number"
                                                className="border p-2.5 border-[#C0C0C0] rounded focus:outline-none "
                                            />
                                        </div>
                                    </div>
                                    <div className="my-7 flex items-center space-x-3">
                                        <input
                                            type="checkbox"
                                            className="size-7"
                                        />
                                        <p>I am not a robot</p>
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#001C6A] p-2 rounded text-white md:text-lg text-semibold mt-2"
                                >
                                    Submit
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="hidden w-full md:w-full lg:w-[40%] h-full space-y-10 lg:flex flex-col items-center">
                        <img
                            src="/images/producttransfer1.svg"
                            alt="productimage"
                            className="w-full h-full"
                        />
                        <img
                            src="/images/producttransfer2.svg"
                            alt="productimage"
                            className="w-full h-full"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-[#001C6A] h-[120px] md:h-[120px] flex items-center mt-10">
                <p className="px-6 md:px-10 lg:px-20 text-2xl md:text-[32px] font-medium text-white text-center">
                    Experience you can trust, Service quality you can easily
                    count on
                </p>
            </div>
            <ParallexContent
                title="We`re delivering the best customer experience"
                button="Contact us"
            />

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
            <BackToTop />
        </motion.div>
    );
};

export default ProductTransfer;
