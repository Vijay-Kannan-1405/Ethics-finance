import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa';
import { FiPhone } from 'react-icons/fi';
import { IoLocationOutline } from 'react-icons/io5';
import { MdOutlineMail } from 'react-icons/md';
import React from 'react';
interface FooterLink {
    name: string;
    href: string;
    icon?: React.ReactNode;
}

const footerLinks: { title: string; links: FooterLink[] }[] = [
    {
        title: 'Explore',
        links: [
            { name: 'About', href: '/contact' },
            { name: 'Contact Us', href: '/contact' },
            { name: 'Terms of Use', href: '/termsandconditions' },
            { name: 'Privacy Policy', href: '/privacypolicy' },
        ],
    },
    {
        title: 'Services',
        links: [
            { name: 'Residential', href: '/residential' },
            { name: 'Commercial', href: '/commercial' },
            { name: 'Protections', href: '/protections' },
        ],
    },
    {
        title: 'Contact Us',
        links: [
            {
                name: '100 Avebury Boulevard, Milton Keynes, MK9 1FH, UK.',
                href: '/contact',
                icon: (
                    <IoLocationOutline size={40} className="text-[#F0B72C]" />
                ),
            },
            {
                name: '0190 8046 306',
                href: 'tel:01908046306',
                icon: <FiPhone size={25} className="text-[#F0B72C]" />,
            },
            {
                name: 'info@ethicsfinance.co.uk',
                href: 'mailto:info@ethicsfinance.co.uk',
                icon: <MdOutlineMail size={25} className="text-[#F0B72C]" />,
            },
        ],
    },
];

const Footer = () => {
    return (
        <footer className="bg-[#2B313D] text-white pt-12 pb-8 px-6 md:px-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Logo & Socials */}
                <div className="flex flex-col gap-4">
                    <img
                        src="images/ethicslogo.svg"
                        alt="logo"
                        className="w-36"
                    />
                    <p className="text-sm text-white">
                        Your financial future with tailored solutions and expert
                        guidance.
                    </p>
                    <div className="flex gap-4 text-xl">
                        <a
                            href="https://www.facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer hover:text-[#F0B72C]"
                        >
                            <FaFacebook />
                        </a>
                        <a
                            href="https://www.twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer hover:text-[#F0B72C]"
                        >
                            <FaTwitter />
                        </a>
                        <a
                            href="https://www.youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer hover:text-[#F0B72C]"
                        >
                            <FaYoutube />
                        </a>
                        <a
                            href="https://www.instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer hover:text-[#F0B72C]"
                        >
                            <FaInstagram />
                        </a>
                    </div>
                </div>

                {/* Footer Links -*/}
                {footerLinks.map((section, index) => (
                    <div key={index}>
                        <h4 className="font-medium text-lg md:mt-4">
                            {section.title}
                        </h4>
                        <ul className="mt-5 space-y-2 text-sm">
                            {section.links.map((link, i) => (
                                <li
                                    key={i}
                                    className="text-sm font-normal text-gray-200 flex items-center gap-2"
                                >
                                    {link.icon && link.icon}
                                    <a
                                        className="hover:font-semibold"
                                        href={link.href}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mt-16 pt-4 text-center text-sm text-[#FFFFFF99] border-t border-[#FFFFFF26]">
                © Copyright 2024 Ethics Finance Ltd. All rights reserved.
                Website by TechZyra.
            </div>
        </footer>
    );
};

export default Footer;
