import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { IoMenu, IoCloseSharp } from 'react-icons/io5';
import { routes } from 'services/constants/routes';

declare global {
    interface Window {
        google: any;
        googleTranslateElementInit: () => void;
    }
}

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const scriptLoadedRef = useRef(false);
    const location = useLocation();
    const navigate = useNavigate();

    const modules = [
        { name: 'Home', id: 'home', path: '/' },
        {
            name: 'Residential',
            id: 'residential',
            path: '/residential',
            dropdown: [
                {
                    name: 'Mortgages',
                    path: `/residential?tab=mortgages`,
                    image: '/images/residential_dropdown1.svg',
                },
                {
                    name: 'Re-Mortgages',
                    path: `/residential?tab=reMortgages`,
                    image: '/images/residential_dropdown2.svg',
                },
                {
                    name: 'First Time Buyers',
                    path: `/residential?tab=firstTimeBuyers`,
                    image: '/images/residential_dropdown3.svg',
                },
                {
                    name: 'Buy-to-let Mortgages',
                    path: `/residential?tab=buyToLetMortgages`,
                    image: '/images/residential_dropdown4.svg',
                },
                {
                    name: 'Product Transfer',
                    path: `/producttransfer`,
                    image: '/images/residential_dropdown5.svg',
                },
            ],
        },
        {
            name: 'Commercial',
            id: 'commercial',
            path: '/commercial',
            dropdown: [
                {
                    name: 'Mortgages',
                    path: `/commercial?tab=mortgages`,
                    image: '/images/residential_dropdown1.svg',
                },
                {
                    name: 'Re-Mortgages',
                    path: `/commercial?tab=reMortgages`,
                    image: '/images/residential_dropdown2.svg',
                },
                {
                    name: 'Business Loan',
                    path: `/commercial?tab=businessLoans`,
                    image: '/images/residential_dropdown3.svg',
                },
            ],
        },
        {
            name: 'Protections',
            id: 'protections',
            path: '/protections',
            dropdown: [
                {
                    name: 'Life Insurance',
                    path: `/protections?tab=protections`,
                    image: '/images/residential_dropdown1.svg',
                },
                {
                    name: 'Critical Illness Cover',
                    path: `/protections?tab=criticalilllnescover`,
                    image: '/images/residential_dropdown2.svg',
                },
                {
                    name: 'Residential Building Insurance',
                    path: `/protections?tab=residentialbuildinginsurance`,
                    image: '/images/residential_dropdown3.svg',
                },
                {
                    name: 'Contents Insurance',
                    path: `/protections?tab=contentsinsurance`,
                    image: '/images/residential_dropdown4.svg',
                },
                {
                    name: 'Income & Accident Protection',
                    path: `/protections?tab=incomeandaccidentprotection`,
                    image: '/images/residential_dropdown1.svg',
                },
                {
                    name: 'LandLord Insurance',
                    path: `/protections?tab=landlordinsurance`,
                    image: '/images/residential_dropdown2.svg',
                },
                {
                    name: 'Commercial Insurance',
                    path: `/protections?tab=commercialinsurance`,
                    image: '/images/residential_dropdown4.svg',
                },
                {
                    name: 'Private Medical Insurance',
                    path: `/protections?tab=privatemedicalinsurance`,
                    image: '/images/residential_dropdown3.svg',
                },
            ],
        },
        { name: 'Contact', id: 'contact', path: '/contact' },
    ];

    const googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
            {
                pageLanguage: 'e',
                includedLanguages: 'ta,en,hi',
                defaultLanguage: 'en',
                autoDisplay: false,
            },
            'google_translate_element'
        );

        setTimeout(() => {
            // Force English as the selected language
            const select = document.querySelector('.goog-te-combo');
            if (select instanceof HTMLSelectElement) {
                select.value = 'en';
                select.dispatchEvent(new Event('change'));
            }

            const widget = document.querySelector('.goog-te-gadget');
            if (widget instanceof HTMLElement) {
                widget.style.visibility = 'visible';
            }
        }, 500);
    };

    useEffect(() => {
        // Only load the script if it hasn’t been loaded yet
        if (scriptLoadedRef.current) return;

        // Check if the script is already in the DOM (from a previous load)
        const existingScript = document.querySelector(
            'script[src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"]'
        );
        if (existingScript) {
            // If the script already exists, just call the init function
            if (window.google && window.google.translate) {
                googleTranslateElementInit();
            }
            return;
        }

        // Create and append the script
        const addScript = document.createElement('script');
        addScript.setAttribute(
            'src',
            '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
        );
        document.body.appendChild(addScript);
        window.googleTranslateElementInit = googleTranslateElementInit;
        scriptLoadedRef.current = true;

        // Cleanup: Remove script and reset global function
        return () => {
            if (document.body.contains(addScript)) {
                document.body.removeChild(addScript);
            }
            // Optionally reset the global function (if needed)
            // delete window.googleTranslateElementInit;
        };
    }, []);

    // Customize the widget appearance
    useEffect(() => {
        const interval = setInterval(() => {
            // Hide "Select Language" text
            const selectText = document.querySelector(
                '.goog-te-gadget span:first-child'
            );
            if (
                selectText instanceof HTMLElement &&
                selectText.textContent?.includes('Select Language')
            ) {
                selectText.style.display = 'none';
            }

            // Remove "Powered by Google" text
            const poweredByText = document.querySelector('.goog-logo-link');
            if (poweredByText instanceof HTMLElement) {
                poweredByText.style.display = 'none';
            }

            // Hide Google branding iframe
            const googleIframe = document.querySelector(
                'iframe.goog-te-banner-frame'
            );
            if (googleIframe instanceof HTMLElement) {
                googleIframe.style.display = 'none';
            }
        }, 500);

        return () => clearInterval(interval);
    }, []);

    const toggleDropdown = (id: string) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

    return (
        <header className="h-[100px] w-full flex items-center justify-between px-6 md:px-10 xl:px-20 sticky top-0 bg-[#001C6A] z-50 shadow-md">
            {/* Logo */}
            <img
                src="/images/ethicsfinancelogo.svg"
                alt="logo"
                className="w-32"
            />

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-8 ">
                {modules.map((val) => (
                    <div key={val.id} className="relative group">
                        <a
                            // href={val.path}
                            className={`text-base text-white hover:text-[#F0B72C] transition flex items-center gap-1 text-nowrap cursor-pointer ${
                                location.pathname === val.path
                                    ? '!text-[#F0B72C] font-bold'
                                    : ''
                            }`}
                            onClick={() => navigate(val.path)}
                        >
                            {val.name}
                            {val.dropdown && <IoIosArrowDown />}
                        </a>

                        {/* Dropdown Menu */}
                        <div className=" absolute w-full h-10 bg-transparent"></div>
                        {val.dropdown && (
                            <div className="absolute left-0 top-10 mt-2 w-52 bg-white shadow-xl drop-shadow-lg rounded-lg p-2 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-opacity duration-200">
                                {val.dropdown.map((item, index) => (
                                    <a
                                        key={`${val.id}-${index}`}
                                        // href={item.path}
                                        className="flex items-center justify-start space-x-2 hover:text-black px-4 py-2 text-[#202124] font-normal hover:bg-gray-200 rounded-md ps-4 text-[15px] cursor-pointer"
                                        onClick={() => navigate(item.path)}
                                    >
                                        <span>{item.name}</span>{' '}
                                        {/* <img
                                            src={item.image}
                                            alt={item.image}
                                        /> */}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            <div className="flex items-center gap-2 ">
                {/* Buttons */}
                <button>
                    <div id="google_translate_element"></div>
                </button>
                <div className="hidden md:flex gap-2 items-center">
                    <button
                        className=" app-button-2 h-[40px]  !text-[#F0B72C] !border-[#F0B72C]"
                        onClick={() => navigate(routes.signIn)}
                    >
                        Login
                    </button>
                    <button
                        className="app-button-fill-2 h-[40px]  !bg-[#F0B72C] !text-black"
                        onClick={() => navigate(routes.signUp)}
                    >
                        Register
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div
                    className="lg:hidden flex items-center cursor-pointer"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {!isMenuOpen ? (
                        <IoMenu className="size-10 text-white" />
                    ) : (
                        <IoCloseSharp className="size-10 text-white" />
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full h-[700px] left-0 w-full bg-[#001C6A] shadow-md lg:hidden">
                    <nav className="flex flex-col items-start gap-4 ps-5 py-4">
                        {modules.map((val) => (
                            <div key={val.id} className="w-full">
                                <div
                                    className={`font-bold text-lg md:text-2xl text-white lg:text-base hover:text-[#F0B72C] transition flex items-center justify-between w-full cursor-pointer ${
                                        location.pathname === val.path
                                            ? '!text-[#F0B72C]'
                                            : ''
                                    }`}
                                    onClick={() =>
                                        val.dropdown && toggleDropdown(val.id)
                                    }
                                >
                                    <a
                                        // href={val.path}
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            navigate(val.path);
                                        }}
                                    >
                                        {val.name}
                                    </a>
                                    {val.dropdown && (
                                        <span className="pe-10 cursor-pointer">
                                            {openDropdown === val.id ? (
                                                <IoIosArrowUp size={25} />
                                            ) : (
                                                <IoIosArrowDown size={25} />
                                            )}
                                        </span>
                                    )}
                                </div>
                                {val.dropdown && openDropdown === val.id && (
                                    <div className="flex flex-col items-start gap-2 ps-4 py-2 ">
                                        {val.dropdown.map((item) => (
                                            <a
                                                key={item.path}
                                                // href={item.path}
                                                className="flex  text-white  space-x-2 hover:text-[#F0B72C] px-2 py-2 font-normal hover:bg-gray-200 cursor-pointer w-full"
                                                onClick={() => {
                                                    setIsMenuOpen(false);
                                                    navigate(item.path);
                                                }}
                                            >
                                                {item.name}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    <div className="flex flex-col items-start gap-4 py-4 ps-5">
                        {/* <div id="google_translate_element"></div> */}
                        <button
                            className="app-button-2 w-3/4 !text-[#F0B72C] !border-[#F0B72C]"
                            onClick={() => navigate(routes.signIn)}
                        >
                            Login
                        </button>
                        <button
                            className="app-button-fill-2 w-3/4 !bg-[#F0B72C] !text-black"
                            onClick={() => navigate(routes.signUp)}
                        >
                            Register
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
