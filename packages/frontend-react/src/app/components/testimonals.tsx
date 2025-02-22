import { useState, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const TestimonialsCarousel = () => {
    const testimonials = [
        {
            name: 'Pandian S',
            role: 'Customer',
            text: '“Refinancing our mortgage with Ethics Finance was incredibly easy. Their knowledgeable staff found us a lower interest rate, saving us hundreds each month. I highly recommend their services to anyone looking to refinance.”',
            imgSrc: 'images/pandian.svg',
        },
        {
            name: 'Christine Rose',
            role: 'Customer',
            text: '“Refinancing our mortgage with Ethics Finance was incredibly easy. Their knowledgeable staff found us a lower interest rate, saving us hundreds each month. I highly recommend their services to anyone looking to refinance.”',
            imgSrc: 'images/pandian.svg',
        },
        {
            name: 'Jane Smith',
            role: 'Customer',
            text: '“Ethics Finance provided exceptional service throughout our home-buying process. They were always available to answer questions and made sure we understood every detail. Their professionalism and dedication made all the difference.”',
            imgSrc: 'images/pandian.svg',
        },
        {
            name: 'Arun Kumar',
            role: 'Customer',
            text: '“Ethics Finance helped us secure a loan with favorable terms despite our complicated financial situation. Their expertise and patience turned our homeownership dream into a reality. Thank you for your outstanding support!”',
            imgSrc: 'images/pandian.svg',
        },
        {
            name: 'Meera R',
            role: 'Customer',
            text: "“Ethics Finance made buying our first home a smooth and stress-free experience. Their team guided us through every step, ensuring we got the best rates. We couldn't be happier with their service!”",
            imgSrc: 'images/pandian.svg',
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
        <div className="py-20 px-6 md:px-10 lg:px-20 bg-white">
            <div className="mb-8 text-center md:text-left">
                <div className="bg-primary-300 p-2 md:p-4 w-fit text-sm md:text-lg font-medium mb-6 rounded-md shadow-md mx-auto md:mx-0">
                    Our Testimonials
                </div>
                <h2 className="text-2xl md:text-4xl font-medium text-gray-800">
                    What our customers say about us
                </h2>
            </div>

            <Slider {...settings} className="mb-10 bg-white">
                {testimonials.map((testimonial, index) => (
                    <div
                        key={index}
                        className=" p-6 rounded-lg flex flex-col justify-between items-center text-center gap-10"
                    >
                        <div className="flex flex-col items-start gap-4 ">
                            <div className="flex space-x-2 items-center">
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
                            </div>
                            <p className="mt-4 text-gray-700 text-start italic">
                                {testimonial.text}
                            </p>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default TestimonialsCarousel;
