import { motion } from 'framer-motion';
import { FaPersonBreastfeeding } from 'react-icons/fa6';
import { GiRotaryPhone } from 'react-icons/gi';

const Contact = () => {
    const textVariants = {
        hidden: { opacity: 0, x: -200 },
        visible: (i: any) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.3, duration: 0.6, ease: 'easeOut' },
        }),
    };

    return (
        <div className="w-full">
            {/* Hero Section */}
            <div
                className="h-auto lg:h-[60vh] w-full bg-no-repeat bg-cover flex items-center"
                style={{ backgroundImage: `url('images/residential_bg.svg')` }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-28 w-full">
                    <div className="flex flex-col gap-6 md:gap-12">
                        <div className="flex text-white font-medium text-sm md:text-xl">
                            <p>Home</p>
                            <p className="mx-2 md:mx-4">|</p>
                            <p>Contact</p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Contact
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Contact Section */}
            <div className="flex flex-col lg:flex-row justify-between gap-10 px-4 md:px-10 lg:px-20 my-10">
                {/* About Us Section */}
                <div className="w-full lg:w-1/2 px-5 flex flex-col">
                    <p className="text-[#202124] text-2xl md:text-3xl font-bold mb-3">
                        Get to know us
                    </p>
                    <h1 className="text-3xl md:text-5xl font-bold text-green-600">
                        Ethics Finance Ltd
                    </h1>
                    <div className="flex items-center space-x-4 my-5">
                        <FaPersonBreastfeeding className="text-green-700 size-8 md:size-10" />
                        <p className="text-lg md:text-xl font-semibold text-[#202124]">
                            Empowering Your Financial Future with Integrity and
                            Trust.
                        </p>
                    </div>
                    <p className="text-base font-semibold text-[#202124] leading-relaxed">
                        We pride ourselves on delivering financial services that
                        are both ethical and reliable. Our mission is to help
                        our clients achieve their financial goals through a
                        range of expertly tailored services, always with a focus
                        on integrity and trust.
                    </p>
                    <p className="text-base font-semibold text-[#202124] leading-relaxed mt-4">
                        Our dedicated team of professionals is passionate about
                        guiding clients on their financial journey. At Ethics
                        Finance Limited, we are more than just a financial
                        service provider; we are your trusted partner in
                        building a secure and prosperous future.
                    </p>

                    {/* Responsive Google Map */}
                    <div className="w-full h-64 md:h-80 lg:h-96 mt-5">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2454.567024155759!2d-0.770632!3d52.032985!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4877aaa77c5325ad%3A0x36f43d1d76ebed83!2s100%20Avebury%20Blvd%2C%20Milton%20Keynes%20MK9%201FH!5e0!3m2!1sen!2suk!4v1739977242012!5m2!1sen!2suk"
                            className="w-full h-full"
                            style={{ border: '0' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>

                {/* Get in Touch Section */}
                <div className="w-full lg:w-1/2 px-5 flex flex-col space-y-4">
                    <h1 className="text-[#202124] text-2xl md:text-3xl font-bold">
                        Get in Touch
                    </h1>
                    <p className="text-base font-semibold text-[#202124]">
                        Get in touch with us for expert financial advice and
                        personalized service. Whether you have questions or need
                        support, we’re here to help.
                    </p>
                    <hr />
                    <p className="text-base font-semibold text-[#202124]">
                        100 Avebury Boulevard, Milton Keynes, MK9 1FH, UK.
                    </p>
                    <div className="flex items-center space-x-4">
                        <GiRotaryPhone className="text-green-700 size-8 md:size-10" />
                        <div className="flex flex-col space-y-2">
                            <a
                                className="text-[#202124]"
                                href="tel:01908046306"
                            >
                                0190 8046 306
                            </a>
                            <a
                                className="text-[#202124]"
                                href="mailto:info@ethicsfinance.co.uk"
                            >
                                info@ethicsfinance.co.uk
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <h1 className="text-[#202124] text-2xl md:text-3xl font-bold text-center my-5">
                        Write a Message
                    </h1>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <input
                                type="text"
                                className="w-full outline-none p-4 rounded bg-gray-100 text-[#202124]"
                                placeholder="Full name"
                                required
                            />
                            <input
                                type="email"
                                className="w-full outline-none p-4 rounded bg-gray-100 text-[#202124]"
                                placeholder="Email"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <input
                                type="tel"
                                className="w-full outline-none p-4 rounded bg-gray-100 text-[#202124]"
                                placeholder="Phone"
                            />
                            <input
                                type="text"
                                className="w-full outline-none p-4 rounded bg-gray-100 text-[#202124]"
                                placeholder="Subject"
                            />
                        </div>
                        <textarea
                            rows={5}
                            placeholder="Message"
                            className="p-4 w-full rounded bg-gray-100 text-[#202124]"
                            required
                        ></textarea>
                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="app-secondary-button-fill px-6 py-3"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
