import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion } from 'framer-motion';
const TestimonialsCarousel = () => {
    const testimonials = [
        {
            name: 'Christine Rose',
            role: 'Customer',
            text: "Ethics Finance made buying our first home a smooth and stress-free experience. Their team guided us through everystep, ensuring we got the best rates. We couldn't be happier with their service!",
            imgSrc: '/images/testimonial1.jpg',
        },
        {
            name: 'Selliah K',
            role: 'Customer',
            text: 'Refinancing our mortgage with Ethics Finance was incredibly easy. Their knowledgeable staff found us a lower interest rate, saving us hundreds each month. I highly recommend their services to anyone looking to refinance.',
            imgSrc: '/images/testimonial2.jpg',
        },
        {
            name: 'Pandian S',
            role: 'Customer',
            text: 'Ethics Finance provided exceptional service throughout our home-buying process. They were always available to answer questions and made sure we understood every detail. Their professionalism and dedication made all the difference.',
            imgSrc: '/images/testimonial3.png',
        },
        {
            name: 'Mike Hardson',
            role: 'Customer',
            text: 'Ethics Finance helped us secure a loan with favorable terms despite our complicated financial situation. Their expertise and patience turned our homeownership dream into a reality. Thank you for your outstanding support!',
            imgSrc: '/images/testimonial4.png',
        },
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 200,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <motion.div
            className="py-20 px-6 md:px-10 lg:px-20 bg-white"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
        >
            {/* Section Header */}
            <motion.div
                className="mb-8 text-center md:text-left"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                viewport={{ once: true }}
            >
                <motion.div
                    className="bg-[#F0B72C1A] p-2 md:p-4 w-fit text-sm md:text-lg font-medium mb-6 rounded-md mx-auto md:mx-0"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true }}
                >
                    Our Testimonials
                </motion.div>
                <motion.h2
                    className="text-2xl md:text-4xl font-medium text-gray-800"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                    viewport={{ once: true }}
                >
                    What our customers say about us
                </motion.h2>
            </motion.div>

            {/* Testimonial Slider */}
            <Slider {...settings} className="mb-10 bg-white">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        className="p-6 rounded-lg flex flex-col justify-between items-center text-center gap-10"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: 'easeOut',
                            delay: index * 0.2,
                        }}
                    >
                        <div className="flex flex-col items-start gap-4 ">
                            <motion.div
                                className="flex space-x-2 items-center"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.6,
                                    ease: 'easeOut',
                                    delay: index * 0.2 + 0.2,
                                }}
                                viewport={{ once: true }}
                            >
                                <img
                                    src={testimonial.imgSrc}
                                    alt="Customer"
                                    className="w-16 h-16 rounded-full border-2 border-primary-300"
                                />
                                <div className="flex flex-col items-start">
                                    <p className="text-lg font-medium text-gray-800">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </motion.div>
                            <motion.img
                                src="/images/testimonialquotes.svg"
                                alt="icon"
                                className="mt-4"
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.6,
                                    ease: 'easeOut',
                                    delay: index * 0.2 + 0.4,
                                }}
                                viewport={{ once: true }}
                            />

                            <motion.p
                                className="text-gray-700 text-start italic"
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 0.8,
                                    ease: 'easeOut',
                                    delay: index * 0.2 + 0.6,
                                }}
                                viewport={{ once: true }}
                            >
                                {testimonial.text}
                            </motion.p>
                        </div>
                    </motion.div>
                ))}
            </Slider>
        </motion.div>
    );
};

export default TestimonialsCarousel;
