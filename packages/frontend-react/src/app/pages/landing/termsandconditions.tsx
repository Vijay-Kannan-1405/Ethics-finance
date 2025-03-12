import { motion } from 'framer-motion';
import BackToTop from 'src/app/components/backToTopButton';

const TermsAndConditions = () => {
    const sections = [
        {
            title: '1. Introduction',
            content:
                'Welcome to Ethics Finance Ltd. These Terms and Conditions ("Terms") govern your use of our website ethicsfinance.co.uk and our financial services. By accessing or using our website and services, you agree to be bound by these Terms.',
        },
        {
            title: '2. Definitions',
            content:
                'For the purposes of these Terms: "Company," "We," "Our," or "Us" refers to Ethics Finance Ltd. "You" or "Your" refers to the individual accessing or using our services. "Services" refers to the financial services provided by Ethics Finance Ltd. "Website" refers to ethicsfinance.co.uk.',
        },
        {
            title: '3. Use of Our Services',
            content:
                'You agree to use our services only for lawful purposes and in a way that does not infringe on the rights of others. Prohibited behavior includes unlawful conduct, fraud, harassment, and interference with the website or services.',
        },
        {
            title: '4. Account Registration',
            content:
                'To use certain features, you may need to register an account. You agree to provide accurate information and maintain confidentiality of your credentials.',
        },
        {
            title: '5. Intellectual Property',
            content:
                'All content on our website is the property of Ethics Finance Ltd or its licensors and protected by intellectual property laws. Unauthorized use is prohibited.',
        },
        {
            title: '6. Limitation of Liability',
            content:
                'Ethics Finance Ltd is not liable for indirect, incidental, or consequential damages resulting from your use of our services.',
        },
        {
            title: '7. Indemnification',
            content:
                'You agree to indemnify and hold harmless Ethics Finance Ltd from any claims arising from your use of our services or violation of these Terms.',
        },
        {
            title: '8. Termination',
            content:
                'We may terminate your access to services immediately if you breach these Terms.',
        },
        {
            title: '9. Changes to These Terms',
            content:
                'We may update these Terms from time to time. Changes are effective when posted on this page.',
        },
        {
            title: '10. Governing Law',
            content:
                'These Terms are governed by the laws of England and Wales. Any disputes shall be resolved in the courts of England and Wales.',
        },
    ];

    const textVariants = {
        hidden: { opacity: 0, x: -200 },
        visible: (i: any) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.3, duration: 0.6, ease: 'easeOut' },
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
                className="h-auto lg:h-[60vh] w-full bg-no-repeat bg-cover bg-[#001C6A]"
                style={{ backgroundImage: `url('/images/secondaryimage.svg')` }}
            >
                <div className="px-5 py-12 lg:px-20 lg:pt-20">
                    <div className="flex flex-col gap-6 md:gap-12 sm:w-full md:w-full">
                        <div className="flex">
                            <p className="text-base md:text-xl text-white font-medium">
                                Home
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                Terms & Conditions
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Terms & Conditions
                        </motion.p>
                        <a
                            href="/contact"
                            className="app-secondary-button-fill h-12 w-fit !bg-[#F0B72C] !text-black"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
            <div className="px-6 md:px-10 lg:px-10 py-12 text-gray-800">
                <div className="max-w-5xl mx-auto rounded-lg">
                    <p className="text-gray-600 text-sm md:text-base text-start mb-10">
                        Effective Date: 22/07/2024
                    </p>
                    {sections.map((section, index) => (
                        <div key={index} className="mb-6">
                            <h2 className="text-xl md:text-2xl font-semibold text-[#001C6A] mb-2">
                                {section.title}
                            </h2>
                            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                                {section.content}
                            </p>
                        </div>
                    ))}
                    <div className="mt-10">
                        <h2 className="text-xl md:text-2xl font-semibold text-[#001C6A] mb-2">
                            Contact Us
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base">
                            If you have any questions about these Terms, please
                            contact us:
                        </p>
                        <ul className="mt-4 text-gray-600 text-sm md:text-base">
                            <li>
                                <strong>Email:</strong>{' '}
                                admin[at]ethicsfinance.co.uk
                            </li>
                            <li>
                                <strong>Mail:</strong> Ethics Finance Ltd, 100
                                Avebury Boulevard, Milton Keynes, MK9 1FH, UK
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <BackToTop />
        </motion.div>
    );
};

export default TermsAndConditions;
