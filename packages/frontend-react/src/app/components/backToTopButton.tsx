import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa6';
const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-10 right-24 p-3 bg-[#001C6A] text-white rounded-full shadow-lg shadow-black transition-opacity z-50 duration-300 ${
                isVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <FaArrowUp />
        </button>
    );
};

export default BackToTop;
