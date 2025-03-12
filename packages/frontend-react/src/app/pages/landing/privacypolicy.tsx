import { motion } from 'framer-motion';
import BackToTop from 'src/app/components/backToTopButton';

const PrivacyPolicy = () => {
    const sections = [
        {
            title: '1. Introduction',
            content:
                'Ethics Finance Ltd ("we", "us", "our") is committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website ethicsfinance.co.uk, use our services, or engage with us in any other way.',
        },
        {
            title: '2. Information We Collect',
            content:
                'We may collect and process the following data about you: Personal Identification Information, Financial Information, Technical Data, and Usage Data.',
        },
        {
            title: '3. How We Use Your Information',
            content:
                'We use your information to provide services, improve services, communicate, and comply with legal obligations.',
        },
        {
            title: '4. Sharing Your Information',
            content:
                'We may share your information with service providers, legal authorities, and in case of business transfers.',
        },
        {
            title: '5. Data Security',
            content:
                'We implement appropriate technical and organizational measures to protect your personal data from unauthorized access, use, or disclosure.',
        },
        {
            title: '6. Your Data Protection Rights',
            content:
                'Under data protection law, you have the right to access, rectify, erase, restrict, object, and withdraw consent regarding your personal data.',
        },
        {
            title: '7. Cookies and Tracking Technologies',
            content:
                'We use cookies and similar tracking technologies to track website activity and store certain information.',
        },
        {
            title: '8. Third-Party Links',
            content:
                'Our website may contain links to third-party websites. This Privacy Policy does not apply to those websites.',
        },
        {
            title: '9. Data Retention',
            content:
                'We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected.',
        },
        {
            title: '10. Changes to This Privacy Policy',
            content:
                'We may update our Privacy Policy from time to time. Changes are effective when posted on this page.',
        },
    ];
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
                                Privacy Policy
                            </p>
                        </div>
                        <motion.p
                            className="text-4xl md:text-[72px]/[82px] font-medium text-white"
                            variants={textVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            Privacy Policy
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
            <div className="px-6 md:px-10 lg:px-20 py-12  text-gray-800">
                <div className="max-w-5xl mx-auto rounded-lg">
                    <p className="text-gray-600 text-sm md:text-base text-start mb-10">
                        Effective Date: 22/07/2024
                    </p>

                    {/* Sections */}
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

                    {/* Contact Section */}
                    <div className="mt-10">
                        <h2 className="text-xl md:text-2xl font-semibold text-[#001C6A] mb-2">
                            Contact Us
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base">
                            If you have any questions about this Privacy Policy,
                            please contact us:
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
export default PrivacyPolicy;
