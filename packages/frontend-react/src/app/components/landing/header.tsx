import { useState } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const modules = [
        { name: 'Home', id: 'home', path: '/home' },
        { name: 'Residential', id: 'residential', path: '/residential' },
        { name: 'Commercial', id: 'commercial', path: '/commercial' },
        { name: 'Protections', id: 'protections', path: '/protections' },
        { name: 'Contact', id: 'contact', path: '/contact' },
    ];

    return (
        <header className="h-[100px] w-full flex items-center justify-between px-6 md:px-20 sticky top-0 bg-white z-50 shadow-md">
            {/* Logo */}
            <img
                src="images/ethics_finance_logo.svg"
                alt="logo"
                className="w-36"
            />

            {/* Navigation Links */}
            <nav className="hidden md:flex gap-12">
                {modules.map((val) => (
                    <a
                        key={val.id}
                        href={val.path}
                        className={`font-bold text-base hover:text-green-600 transition ${window.location.pathname?.includes(val.path) ? 'text-primary-400' : ''}`}
                    >
                        {val.name}
                    </a>
                ))}
            </nav>

            {/* Buttons */}
            <div className="hidden md:flex gap-4">
                <button className="app-button">Login</button>
                <button className="app-button-fill">Register</button>
            </div>

            {/* Mobile Menu Button */}
            <div
                className="md:hidden flex items-center cursor-pointer"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <div className="space-y-1">
                    <span className="block h-1 w-6 bg-black"></span>
                    <span className="block h-1 w-6 bg-black"></span>
                    <span className="block h-1 w-6 bg-black"></span>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden">
                    <nav className="flex flex-col items-center gap-4 py-4">
                        {modules.map((val) => (
                            <a
                                key={val.id}
                                href={val.path}
                                className="font-bold text-base hover:text-green-600 transition"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {val.name}
                            </a>
                        ))}
                    </nav>
                    <div className="flex flex-col items-center gap-4 py-4">
                        <button className="app-button w-3/4">Login</button>
                        <button className="app-button-fill w-3/4">
                            Register
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
