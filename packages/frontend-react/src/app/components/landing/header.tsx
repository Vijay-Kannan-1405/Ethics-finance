import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { IoMenu, IoCloseSharp } from 'react-icons/io5';

declare global {
    interface Window {
      google: any;
      googleTranslateElementInit: () => void;
    }
  }

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const location = useLocation();

    const modules = [
        { name: 'Home', id: 'home', path: '/home' },
        {
            name: 'Residential',
            id: 'residential',
            path: '/residential',
            dropdown: [
                {
                    name: 'Mortgages',
                    path: `/residential?tab=mortgages`,
                    image: 'images/residential_dropdown1.svg',
                },
                {
                    name: 'Re-Mortgages',
                    path: `/residential?tab=reMortgages`,
                    image: 'images/residential_dropdown2.svg',
                },
                {
                    name: 'First Time Buyers',
                    path: `/residential?tab=firstTimeBuyers`,
                    image: 'images/residential_dropdown3.svg',
                },
                {
                    name: 'Buy-to-let Mortgages',
                    path: `/residential?tab=buyToLetMortgages`,
                    image: 'images/residential_dropdown4.svg',
                },
                {
                    name: 'Product Transfer',
                    path: `/producttransfer`,
                    image: 'images/residential_dropdown5.svg',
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
                    image: 'images/residential_dropdown1.svg',
                },
                {
                    name: 'Re-Mortgages',
                    path: `/commercial?tab=reMortgages`,
                    image: 'images/residential_dropdown2.svg',
                },
                {
                    name: 'Business Loan',
                    path: `/commercial?tab=businessLoans`,
                    image: 'images/residential_dropdown3.svg',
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
                    image: 'images/residential_dropdown1.svg',
                },
                {
                    name: 'Critical Illness Cover',
                    path: `/protections?tab=criticalilllnescover`,
                    image: 'images/residential_dropdown2.svg',
                },
                {
                    name: 'Residential Building Insurance',
                    path: `/protections?tab=residentialbuildinginsurance`,
                    image: 'images/residential_dropdown3.svg',
                },
                {
                    name: 'Contents Insurance',
                    path: `/protections?tab=contentsinsurance`,
                    image: 'images/residential_dropdown4.svg',
                },
                {
                    name: 'Income & Accident Protection',
                    path: `/protections?tab=incomeandaccidentprotection`,
                    image: 'images/residential_dropdown1.svg',
                },
                {
                    name: 'LandLord Insurance',
                    path: `/protections?tab=landlordinsurance`,
                    image: 'images/residential_dropdown2.svg',
                },
                {
                    name: 'Commercial Insurance',
                    path: `/protections?tab=commercialinsurance`,
                    image: 'images/residential_dropdown4.svg',
                },
                {
                    name: 'Private Medical Insurance',
                    path: `/protections?tab=privatemedicalinsurance`,
                    image: 'images/residential_dropdown3.svg',
                },
            ],
        },
        { name: 'Contact', id: 'contact', path: '/contact' },
    ];
  
    const googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            autoDisplay: false,
            includedLanguages : 'en,ta,hi'
          },
          "google_translate_element"
        );
      };
      useEffect(() => {
        const addScript = document.createElement("script");
        addScript.setAttribute(
          "src",
          "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        );
        document.body.appendChild(addScript);
        window.googleTranslateElementInit = googleTranslateElementInit;
      }, []);

      useEffect(() => {
        const poweredByText = document.querySelector('.powered-by');
        if (poweredByText) {
          poweredByText.remove();
        }
      }, []);

    const toggleDropdown = (id: string) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

    return (
<<<<<<< HEAD
        <header className="h-[100px] w-full flex items-center gap-12 justify-between px-6 md:px-20 sticky top-0 bg-white z-50 shadow-md">
=======
        <header className="h-[100px] w-full flex items-center justify-between px-6 md:px-20 sticky top-0 bg-[#001C6A] z-50 shadow-md">
>>>>>>> 20eb33d (Design Modified)
            {/* Logo */}
            <img src="images/ethicslogo.svg" alt="logo" className="w-36" />

            {/* Navigation */}
            <nav className="hidden lg:flex gap-8">
                {modules.map((val) => (
                    <div key={val.id} className="relative group">
                        <a
                            href={val.path}
<<<<<<< HEAD
                            className={`text-base hover:text-green-600 transition flex items-center gap-1 text-nowrap  ${
=======
                            className={`text-base text-white hover:text-[#F0B72C] transition flex items-center gap-1 ${
>>>>>>> 20eb33d (Design Modified)
                                location.pathname === val.path
                                    ? 'text-[#F0B72C] font-bold'
                                    : ''
                            }`}
                        >
                            {val.name}
                            {val.dropdown && <IoIosArrowDown />}
                        </a>

                        {/* Dropdown Menu */}
                        <div className=" absolute w-full h-10 bg-transparent"></div>
                        {val.dropdown && (
                            <div className="absolute left-0 top-10 mt-2 w-60 bg-white shadow-xl drop-shadow-lg rounded-lg p-2 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-opacity duration-200">
                                {val.dropdown.map((item) => (
                                    <a
                                        key={`${val.path}`}
                                        href={item.path}
                                        className="flex items-center justify-between space-x-2 hover:text-[#F0B72C] px-4 py-2 text-[#202124] font-normal hover:bg-gray-200 rounded-md"
                                    >
                                        <span>{item.name}</span>{' '}
                                        <img
                                            src={item.image}
                                            alt={item.image}
                                        />
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            <div className="flex items-center">
                {/* Buttons */}
                <div className="hidden md:flex gap-4">
                    {/* <button className="app-button space-x-2">
                        <span>English</span> <IoIosArrowDown />
<<<<<<< HEAD
                    </button> */}
                    <div id="google_translate_element" ></div>
                    <button className="app-button h-[40px] mt-[16px]">Login</button>
                    <button className="app-button-fill h-[40px] mt-[16px]">Register</button>
=======
                    </button>
                    <button className="app-button !text-[#F0B72C] !border-[#F0B72C]">
                        Login
                    </button>
                    <button className="app-button-fill !bg-[#F0B72C] !text-black">
                        Register
                    </button>
>>>>>>> 20eb33d (Design Modified)
                </div>

                {/* Mobile Menu Button */}
                <div
                    className="lg:hidden flex items-center cursor-pointer"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {!isMenuOpen ? (
                        <IoMenu className="size-10" />
                    ) : (
                        <IoCloseSharp className="size-10" />
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full h-[700px] left-0 w-full bg-white shadow-md lg:hidden">
                    <nav className="flex flex-col items-start gap-4 ps-5 py-4">
                        {modules.map((val) => (
                            <div key={val.id} className="w-full">
                                <div
                                    className={`font-bold text-lg md:text-2xl lg:text-base hover:text-green-600 transition flex items-center justify-between w-full ${
                                        location.pathname === val.path
                                            ? 'text-green-600'
                                            : ''
                                    }`}
                                    onClick={() =>
                                        val.dropdown && toggleDropdown(val.id)
                                    }
                                >
                                    <a
                                        href={val.path}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {val.name}
                                    </a>
                                    {val.dropdown && (
                                        <span className="pe-10">
                                            {openDropdown === val.id ? (
                                                <IoIosArrowUp size={30} />
                                            ) : (
                                                <IoIosArrowDown size={30} />
                                            )}
                                        </span>
                                    )}
                                </div>
                                {val.dropdown && openDropdown === val.id && (
                                    <div className="flex flex-col items-start gap-2 ps-4 py-2 ">
                                        {val.dropdown.map((item) => (
                                            <a
                                                key={item.path}
                                                href={item.path}
                                                className="flex items-center  justify-between   space-x-2 hover:text-[#267F4C] px-2 py-2 text-[#202124] font-normal hover:bg-gray-200  w-full"
                                                onClick={() =>
                                                    setIsMenuOpen(false)
                                                }
                                            >
                                                <span>{item.name}</span>{' '}
                                                <img
                                                    src={item.image}
                                                    alt={item.image}
                                                    className="pe-20"
                                                />
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    <div className="flex flex-col items-start gap-4 py-4 ps-5">
                        <button className=" px-6 py-2 bg-[#F5F5F5] flex items-center space-x-4">
                            <span>English</span> <IoIosArrowDown />
                        </button>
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
