import { useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { IoMenu, IoCloseSharp } from 'react-icons/io5';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const modules = [
        { name: 'Home', id: 'home', path: '/home' },
        {
            name: 'Residential',
            id: 'residential',
            path: '/residential',
            dropdown: [
                { name: 'Mortgages', path: '/residential' },
                { name: 'Re-Mortgages', path: '/residential' },
                { name: 'First Time Buyers', path: '/residential' },
                { name: 'Buy-to-let Mortgages', path: '/residential' },
            ],
        },
        {
            name: 'Commercial',
            id: 'commercial',
            path: '/commercial',
            dropdown: [
                { name: 'Mortgages', path: '/commercial' },
                { name: 'Re-Mortgages', path: '/commercial' },
                { name: 'Business Loan', path: '/commercial' },
            ],
        },
        { name: 'Protections', id: 'protections', path: '/protections' },
        { name: 'Contact', id: 'contact', path: '/contact' },
    ];

    return (
        <header className="h-[100px] w-full flex items-center justify-between px-6 md:px-20 sticky top-0 bg-white z-50 shadow-md">
            {/* Logo */}
            <img src="images/ethics_finance_logo.svg" alt="logo" className="w-36" />

            {/* Navigation */}
            <nav className="hidden lg:flex gap-12">
                {modules.map((val) => (
                    <div key={val.id} className="relative group">
                        <a
                            href={val.path}
                            className="font-bold text-base hover:text-green-600 transition flex items-center gap-1"
                        >
                            {val.name}
                            {val.dropdown && <IoIosArrowDown />}
                        </a>

                        {/* Dropdown Menu */}
                        <div className=' absolute w-full h-10 bg-transparent'></div>
                        {val.dropdown && (
                            <div className="absolute left-0 top-10 mt-2 w-48 bg-white shadow-xl drop-shadow-lg rounded-lg p-2 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-opacity duration-200">
                                {val.dropdown.map((item) => (
                                    <a
                                        key={item.path}
                                        href={item.path}
                                        className="block px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-md"
                                    >
                                        {item.name}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            <div className="flex space-x-3 items-center">
                {/* Buttons */}
                <div className="hidden md:flex gap-4">
                    <button className="app-button space-x-2">
                        <span>English</span> <IoIosArrowDown />
                    </button>
                    <button className="app-button">Login</button>
                    <button className="app-button-fill">Register</button>
                </div>

                {/* Mobile Menu Button */}
                <div
                    className="lg:hidden flex items-center cursor-pointer"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {!isMenuOpen ? <IoMenu className="size-10" /> : <IoCloseSharp className="size-10" />}
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white shadow-md lg:hidden">
                    <nav className="flex flex-col items-start gap-4 ps-5 py-4">
                        {modules.map((val) => (
                            <a
                                key={val.id}
                                href={val.path}
                                className="font-bold text-lg md:text-2xl lg:text-base hover:text-green-600 transition"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {val.name}
                            </a>
                        ))}
                    </nav>

                    <div className="flex flex-col items-start gap-4 py-4 ps-5">
                        <button className="app-button w-3/4">Login</button>
                        <button className="app-button-fill w-3/4">Register</button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
