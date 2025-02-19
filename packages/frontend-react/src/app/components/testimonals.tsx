import React, { useState, useEffect, useRef } from "react";

const TestimonialsCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const intervalRef = useRef<number | null>(null);

    const testimonials = [
        {
            name: "Pandian S",
            role: "Customer",
            text: "“Refinancing our mortgage with Ethics Finance was incredibly easy. Their knowledgeable staff found us a lower interest rate, saving us hundreds each month. I highly recommend their services to anyone looking to refinance.”",
            imgSrc: "images/pandian.svg",
        },
        {
            name: "John Doe",
            role: "Customer",
            text: "“The team at Ethics Finance made the mortgage refinancing process so seamless. I was able to lower my payments and get better terms. Highly recommend their service!”",
            imgSrc: "images/john-doe.svg",
        },
        {
            name: "Jane Smith",
            role: "Customer",
            text: "“I had an excellent experience refinancing with Ethics Finance. Their expertise helped me save money, and the process was so easy. Would definitely use them again.”",
            imgSrc: "images/jane-smith.svg",
        },
        {
            name: "Arun Kumar",
            role: "Customer",
            text: "“Ethics Finance provided me with great financial advice and an easy process. I was able to secure a great deal thanks to their expert guidance.”",
            imgSrc: "images/arun-kumar.svg",
        },
        {
            name: "Meera R",
            role: "Customer",
            text: "“I had an amazing experience with Ethics Finance. They made everything smooth and hassle-free. Highly recommend their services!”",
            imgSrc: "images/meera-r.svg",
        },
    ];

    const visibleItems = 4; // Show 3 testimonials at once

    const startAutoSlide = () => {
        stopAutoSlide(); // Clear any existing interval
        intervalRef.current = window.setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        }, 3000);
    };

    const stopAutoSlide = () => {
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    useEffect(() => {
        startAutoSlide();
        return stopAutoSlide; // Cleanup on unmount
    }, []);

    const handlePrev = () => {
        stopAutoSlide();
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
        startAutoSlide();
    };

    const handleNext = () => {
        stopAutoSlide();
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        startAutoSlide();
    };

    return (
        <div
            className="py-24 px-6 md:px-10 lg:px-20"
            onMouseEnter={stopAutoSlide}
            onMouseLeave={startAutoSlide}
        >
            <div className="mb-8">
                <div className="bg-primary-300 p-2 md:p-4 w-fit text-sm md:text-lg font-medium mb-8">
                    Our Testimonials
                </div>
                <h2 className="text-2xl md:text-5xl font-medium">
                    What our customer
                    <br />
                    says about us
                </h2>
            </div>
            <div className="relative overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out gap-6"
                    style={{
                        transform: `translateX(-${(currentIndex * 100) / visibleItems}%)`,
                        width: `${(testimonials.length * 100) / visibleItems}%`,
                    }}
                >
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-[#F5F5F766] p-6 rounded-lg w-full md:w-1/3 flex-shrink-0"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.imgSrc}
                                    alt="Customer"
                                    className="w-12 h-12 rounded-full"
                                />
                                <div>
                                    <p className="text-lg font-medium">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4 text-gray-700">
                                {testimonial.text}
                            </p>
                        </div>
                    ))}
                </div>
                {/* Navigation Buttons */}
                <button
                    onClick={handlePrev}
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-600 text-white p-2 rounded-full z-10"
                >
                    &#8592;
                </button>
                <button
                    onClick={handleNext}
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-600 text-white p-2 rounded-full z-10"
                >
                    &#8594;
                </button>
            </div>
        </div>
    );
};

export default TestimonialsCarousel;
