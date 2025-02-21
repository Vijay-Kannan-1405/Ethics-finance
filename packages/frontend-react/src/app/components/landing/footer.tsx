const Footer = () => {
    return (
        <footer className="bg-primary-500 text-white pt-12 pb-8 px-6 md:px-20">
            <div className="flex flex-col md:flex-row justify-between gap-8">
                <div className="flex flex-col gap-4 md:w-1/4">
                    <img
                        src="images/ethics_fin_logo_white.svg"
                        alt="logo"
                        className="w-36"
                    />
                    <div>
                        <p className="mt-2 text-lg">
                            Your financial future with tailored solutions and
                            expert guidance.
                        </p>
                    </div>
                </div>
                <div className="md:w-1/4">
                    <h4 className="font-medium text-2xl">Explore</h4>
                    <ul className="mt-2 space-y-2 text-sm">
                        <li className="text-lg font-normal">
                            <a className=" hover:font-bold" href="/contact">
                                About
                            </a>
                        </li>
                        <li className="text-lg font-normal">
                            <a className=" hover:font-bold" href="/contact">
                                Contact Us
                            </a>
                        </li>
                        <li className="text-lg font-normal">
                            <a
                                className=" hover:font-bold"
                                href="/termsandconditions"
                            >
                                Terms of Use
                            </a>
                        </li>
                        <li className="text-lg font-normal">
                            <a
                                className=" hover:font-bold"
                                href="/privacypolicy"
                            >
                                Privacy Policy
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="md:w-1/4">
                    <h4 className="font-medium text-2xl">About Us</h4>
                    <ul className="mt-2 space-y-2 text-sm">
                        <li className="text-lg font-normal">
                            <a className=" hover:font-bold" href="/contact">
                                Company
                            </a>
                        </li>
                        <li className="text-lg font-normal">
                            <a className=" hover:font-bold" href="/contact">
                                Contact
                            </a>
                        </li>
                        <li className="text-lg font-normal">
                            <a className=" hover:font-bold" href="/contact">
                                Career
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="md:w-1/4">
                    <h4 className="font-medium text-2xl">Social Links</h4>
                    <div className="flex gap-4 mt-2 text-xl">
                        <img src="images/facebook.svg" alt="facebook" />
                        <img src="images/twitter.svg" alt="twitter" />
                        <img src="images/youtube.svg" alt="youtube" />
                        <img src="images/insta.svg" alt="insta" />
                    </div>
                </div>
            </div>
            <div className="mt-12 pt-6 text-center text-sm text-[#FFFFFF99] border-t-[1px] border-[#FFFFFF26]">
                © Copyright 2024 Ethics Finance Ltd. All rights reserved.
                Website by TechZyra.
            </div>
        </footer>
    );
};

export default Footer;
