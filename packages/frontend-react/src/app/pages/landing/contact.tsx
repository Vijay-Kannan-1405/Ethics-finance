import { motion } from 'framer-motion';
import BackToTop from 'src/app/components/backToTopButton';
import { useState, useEffect } from 'react';
import ParallexContent from 'src/app/components/parallexContent';
import TestimonialsCarousel from 'src/app/components/testimonals';

const Contact = () => {
    const [index, setIndex] = useState(0);
    const images = [
        '/images/secondaryimage.svg',
        '/images/residentialhome2.webp',
        '/images/residentialhome3.webp',
    ];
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
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="w-full overflow-hidden"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
        >
            {/* Hero Section */}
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
                                Contact
                            </p>
                        </div>

                        <motion.p
                            className="text-4xl md:text-6xl font-medium text-white"
                            initial={{ opacity: 0, x: -200 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        >
                            Contact Us
                        </motion.p>

                        <button
                            onClick={() => {
                                document
                                    .getElementById('get-in-touch')
                                    ?.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'center',
                                    });
                            }}
                            className="app-secondary-button-fill h-12 w-fit !text-black !bg-[#F0B72C]"
                        >
                            About Us
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row justify-between px-6 md:px-10 lg:px-20 mt-10 gap-14 mb-10">
                <div className="w-full lg:w-1/2 flex flex-col space-y-4 ">
                    <h1 className="text-[#001C6A] text-3xl md:text-4xl font-medium mb-2">
                        Ethics Finance Ltd
                    </h1>
                    <h2 className="text-[#202124] text-xl md:text-2xl mb-1">
                        Empowering Your Financial Future with Integrity and
                        Trust.
                    </h2>
                    <p className="text-[#202124] text-[17px]">
                        We pride ourselves on delivering financial services that
                        are both ethical and reliable. Our mission is to help
                        our clients achieve their financial goals through a
                        range of expertly tailored services, always with a focus
                        on integrity and trust.
                    </p>
                    <p className="text-[#202124] text-[17px]">
                        Our dedicated team of professionals is passionate about
                        guiding clients on their financial journey. We value the
                        principles of trust and integrity above all, striving to
                        build long-term relationships with our clients based on
                        these core values. At Ethics Finance Limited, we are
                        more than just a financial service provider; we are your
                        trusted partner in building a secure and prosperous
                        future.
                    </p>
                </div>
                <div className="w-full lg:w-1/2 ">
                    <img
                        src="/images/contactimage.svg"
                        alt="ethics image"
                        className="w-full h-full"
                    />
                </div>
            </div>

            <ParallexContent
                title="We`re delivering the best customer experience"
                button="Contact us"
            />

            <div className="w-full bg-[#001C6A] py-3 px-3 md:px-10 lg:px-20  md:flex justify-between items-center">
                <h1 className="text-3xl md:text-[32px] text-white">
                    <span className="text-[#F0B72C]">Contact </span> with us for{' '}
                    <br />
                    any advice
                </h1>
                <div className="lg:pe-20 mt-5 md:mt-0">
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

            <div
                id="get-in-touch"
                className="flex flex-col lg:flex-row justify-center px-6 md:px-10 lg:px-20 gap-14 mt-10"
            >
                {/* Left Side - Map */}
                <div className="w-full lg:w-[500px] h-[400px]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2454.567024155759!2d-0.770632!3d52.032985!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4877aaa77c5325ad%3A0x36f43d1d76ebed83!2s100%20Avebury%20Blvd%2C%20Milton%20Keynes%20MK9%201FH!5e0!3m2!1sen!2suk!4v1739977242012!5m2!1sen!2suk"
                        className="w-full h-full"
                        style={{ border: '0' }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

                {/* Right Side - Content */}
                <div className="flex items-start mt-10 w-full lg:w-1/2 lg:pe-16">
                    <div className="w-full md:px-5 flex flex-col space-y-4">
                        <h1 className="text-[#001C6A] text-2xl md:text-3xl font-bold mb-2">
                            Get in Touch
                        </h1>
                        <p className="text-base font-normal text-[#202124]">
                            Get in touch with us for expert financial advice and
                            personalized service. Whether you have questions or
                            need support, we’re here to help.
                        </p>
                        <p className="text-lg font-medium text-[#202124] pe-20">
                            100 Avebury Boulevard, Milton Keynes, MK9 1FH, UK.
                        </p>
                        <div className="flex items-center space-x-4">
                            <div className="flex flex-col space-y-2">
                                <a
                                    className="text-[#001C6A] text-3xl font-semibold"
                                    href="tel:01908046306"
                                >
                                    0190 8046 306
                                </a>
                                <a
                                    className="text-[#001C6A]"
                                    href="mailto:info@ethicsfinance.co.uk"
                                >
                                    info@ethicsfinance.co.uk
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#001C6A] h-[120px] md:h-[120px] flex items-center mt-10">
                <p className="px-6 md:px-10 lg:px-20 text-2xl md:text-[32px] font-medium text-white text-center">
                    Experience you can trust, Service quality you can easily
                    count on
                </p>
            </div>

            <div className="mt-10 px-6 md:px-10 lg:px-20 w-full items-center flex flex-col justify-center ">
                <h1 className="text-[#001C6A] text-2xl md:text-3xl font-bold text-center my-5">
                    Write a Message
                </h1>
                <form className="space-y-4 ">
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
                            className="bg-[#001C6A] text-white  font-semibold  py-3 w-full uppercase"
                        >
                            Send A Message
                        </button>
                    </div>
                </form>
            </div>
            <TestimonialsCarousel />
            <BackToTop />
        </motion.div>
    );
};

export default Contact;
