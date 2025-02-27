import { motion } from 'framer-motion';

const ProductTransfer = () => {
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
                <div className="px-5 py-12 md:px-10 lg:px-20 lg:pt-20">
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
                                Product Transfer
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Product Transfer
                        </motion.p>

                        <button className="app-secondary-button-fill h-12 w-fit !bg-[#F0B72C] !text-white">
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-20 mt-20">
                <div className="w-full border border-[#7C7C7C] rounded-xl h-fit flex flex-col md:flex-col lg:flex-row px-3 py-5 md:p-10 lg:p-20 bg-[#F5F5F780]">
                    <div className="w-full lg:w-[60%] h-fit pe-3 lg:pe-5">
                        <div>
                            <h1 className="text-2xl bg-[#DDFA8880] text-[#202124] inline-block p-2 font-medium">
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
                                                type="date"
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
                                    <div className="flex flex-col md:flex-row mt-3 space-y-3 space-x-2 md:space-x-5 w-full">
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
                                    <div className="flex flex-col md:flex-row space-y-3 mt-3 space-x-2 md:space-x-5 w-full">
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
                                    className="w-full bg-[#267F4C] p-2 rounded text-white md:text-lg text-semibold"
                                >
                                    Submit
                                </button>
                            </form>
                        </div>
                    </div>
                    <div className="hidden w-full md:w-full lg:w-[40%] h-full space-y-10 lg:flex flex-col items-center">
                        <img
                            src="images/producttransfer1.svg"
                            alt="productimage"
                        />
                        <img
                            src="images/producttransfer2.svg"
                            alt="productimage"
                        />
                    </div>
                </div>
            </div>
            <div className="relative mt-10 lg:mt-20">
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
                                    className="app-secondary-button-fill h-12 w-fit !bg-white hover:!bg-black mt-12"
                                    // className="mt-4 px-6 py-2 bg-white text-green-700 font-semibold rounded-lg shadow-lg hover:bg-gray-200"
                                >
                                    Contact us
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="blue-linear h-[300px] sm:h-[285px] md:h-[285px]" />
            </div>
            <div className="w-full bg-[#DDFA88] py-5 px-3 md:px-10 lg:px-20 h-auto md:h-40 md:flex justify-between items-center mb-20">
                <h1 className="text-3xl md:text-5xl text-[#202124]">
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
        </motion.div>
    );
};

export default ProductTransfer;
