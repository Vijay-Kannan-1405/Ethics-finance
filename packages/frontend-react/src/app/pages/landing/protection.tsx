import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaChevronRight } from 'react-icons/fa6';
import { useLocation } from 'react-router-dom';
import { FaChevronLeft } from 'react-icons/fa6';
import TestimonialsCarousel from 'src/app/components/testimonals';
import ParallexContent from 'src/app/components/parallexContent';
import { FiPlus } from 'react-icons/fi';
// import Heroimage from 'src/app/components/heroImage';
import BackToTop from 'src/app/components/backToTopButton';
type InsuranceCategory = {
    name: string;
    firstPara: string;
    secondPara: string;
    image: string;
    card1Image: string;
    card1Span: string;
    card1Text: string;
    card2Image: string;
    card2Span: string;
    card2Text: string;
    description: string;
    image1: string;
    image2: string;
    faqs: { question: string; answer: string }[];
};

const Protection = () => {
    const [activeTab, setActiveTab] = useState<any>('protections');
    const [activeIndex, setActiveIndex] = useState(null);
    const [showMore, setShowMore] = useState(false);
    const [tabsWidth, setTabsWidth] = useState('md:w-[850px]');
    const location = useLocation();

    const images = [
        '/images/protectionhero1.jpg',
        '/images/protectionhero2.jpg',
        '/images/protectionhero3.jpg',
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const [startIndex, setStartIndex] = useState(0);
    const visibleItems = 4;

    const nextSlide = () => {
        if (startIndex + visibleItems < tabs.length) {
            setStartIndex(startIndex + 4);
            setTabsWidth('md:w-[980px]');
        }
    };

    const prevSlide = () => {
        if (startIndex - visibleItems >= 0) {
            setStartIndex(startIndex - visibleItems);
            setTabsWidth('md:w-[850px]');
        }
    };

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const tabFromURL = params.get('tab');

        if (tabFromURL) {
            setActiveTab(tabFromURL);
        }
    }, [location]);

    const tabs = [
        { id: 'protections', label: 'Protections' },
        { id: 'criticalilllnescover', label: 'Critical Illness Cover' },
        {
            id: 'residentialbuildinginsurance',
            label: 'Residential Building Insurance',
        },
        { id: 'contentsinsurance', label: 'Contents Insurance' },
        {
            id: 'incomeandaccidentprotection',
            label: 'Income & Accident Protection',
        },
        { id: 'landlordinsurance', label: 'LandLord Insurance' },
        { id: 'commercialinsurance', label: 'Commercial Insurance' },
        { id: 'privatemedicalinsurance', label: 'Private Medical Insurance' },
    ];

    const insuranceType: Record<string, InsuranceCategory> = {
        protections: {
            name: 'Life Insurance',
            firstPara:
                'Life insurance is a crucial component of financial planning for individuals and families in the UK, providing a safety net that ensures financial security for your loved ones in the event of your passing. By paying regular premiums, policyholders can secure a lump sum payment for their beneficiaries, helping to cover expenses such as mortgage payments, household bills, and even future educational costs for children. Life insurance provides peace of mind, knowing that those you care about most are protected from financial hardship during a difficult time.',
            secondPara:
                'There are various types of life insurance policies available to suit different needs and circumstances. Term life insurance is one of the most popular options, offering coverage for a specific period, such as 10, 20, or 30 years. This type of policy is often chosen to cover the duration of a mortgage or until children reach adulthood. Whole-of-life insurance, on the other hand, provides coverage for the entirety of the policyholder’s life, guaranteeing a payout whenever death occurs. Additionally, some policies offer critical illness cover, which provides financial support if the policyholder is diagnosed with a serious illness.',
            image: '/images/protection_lifeinsurace_main.jpg',
            card1Image: '/images/residential1.svg',
            card1Span: 'Financial Security:',
            card1Text:
                'Provides a financial safety net for your loved ones, covering expenses such as mortgages, bills, and education costs.',
            card2Image: '/images/residential2.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                'Ensures that your family is protected from financial hardship in the event of your death.',
            description:
                'When selecting a life insurance policy, it’s essential to consider factors such as the amount of coverage needed, the length of the policy, and any additional benefits that may be required. Comparing quotes from different insurers can help you find the best policy to fit your budget and needs. It’s also advisable to review your policy periodically to ensure it remains adequate as your circumstances change, such as after significant life events like marriage, the birth of a child, or purchasing a home.',
            image1: '/images/protection1.svg',
            image2: '/images/protection2.svg',
            faqs: [
                {
                    question: 'What is life insurance?',
                    answer: 'Life insurance is a policy that pays out a lump sum to your beneficiaries in the event of your death. This payout can help cover financial obligations and support your loved ones during a difficult time.',
                },
                {
                    question: 'How much life insurance coverage do I need?',
                    answer: 'The amount of coverage depends on your personal circumstances, including your financial obligations, income, and the future needs of your dependents. A common approach is to multiply your annual income by a certain number of years or calculate the total amount of your financial commitments.',
                },
                {
                    question:
                        'What is the difference between term life insurance and whole-of-life insurance?',
                    answer: 'Term life insurance provides coverage for a specific period, such as 10, 20, or 30 years, while whole-of-life insurance covers you for your entire life. Term policies are typically more affordable, but whole-of-life policies guarantee a payout whenever death occurs.',
                },
                {
                    question:
                        'Can I get life insurance if I have a pre-existing medical condition?',
                    answer: 'Yes, it is possible to get life insurance with a pre-existing medical condition, but it may affect your premiums and the terms of your policy. It’s important to disclose all health information accurately during the application process to avoid issues with future claims.',
                },
                {
                    question: 'What happens if I miss a premium payment?',
                    answer: 'Missing a premium payment can risk your policy lapsing, which means you could lose your coverage. Some insurers offer a grace period during which you can make the payment to keep the policy active. It’s essential to contact your insurer promptly if you encounter payment difficulties to discuss your options.',
                },
            ],
        },
        criticalilllnescover: {
            name: 'Critical Illness Cover',
            firstPara:
                'Critical illness cover is an essential insurance policy for individuals seeking financial protection against serious health conditions in the UK. This type of insurance provides a lump sum payment if you are diagnosed with a specified critical illness, such as cancer, heart attack, stroke, or multiple sclerosis. The payout can be used to cover medical expenses, household bills, mortgage payments, or any other financial obligations, allowing you to focus on recovery without the added stress of financial worries. This coverage is designed to provide peace of mind, knowing that you and your family will have financial support during challenging times.',
            secondPara:
                'Critical illness cover differs from standard life insurance in that it focuses specifically on providing benefits while you are alive, after being diagnosed with a severe health condition. Policies typically cover a range of illnesses, but it is crucial to understand the specific conditions included and any exclusions. Some policies also offer additional benefits, such as partial payouts for less severe conditions or coverage for children at no extra .cost. These features make critical illness cover a versatile and valuable addition to your financial protection plan',
            image: '/images/protection_criticalillness_main.svg',
            card1Image: '/images/residential3.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                'Provides a lump sum payment upon diagnosis of a specified critical illness, helping to cover medical costs, living expenses, and other financial commitments.',
            card2Image: '/images/residential4.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                ' Ensures financial stability and support for you and your family during challenging health crises.',
            description:
                'When choosing a critical illness policy, consider factors such as the range of conditions covered, the policy’s terms and conditions, and the amount of coverage you need. It is advisable to compare different policies and seek professional advice to ensure you select the best option for your circumstances. Regularly reviewing your policy is also important to ensure it continues to meet your needs, especially after significant life changes such as marriage, having children, or changes in your health status.',
            image1: '/images/protection1.svg',
            image2: '/images/protection2.svg',
            faqs: [
                {
                    question: 'What is critical illness cover?',
                    answer: 'Critical illness cover is an insurance policy that provides a lump sum payment if you are diagnosed with a specified critical illness. The payout can be used to cover medical expenses, household bills, mortgage payments, or any other financial obligations.',
                },
                {
                    question:
                        'What illnesses are typically covered by critical illness policies?',
                    answer: 'Policies vary, but commonly covered illnesses include cancer, heart attack, stroke, multiple sclerosis, and major organ transplants. It is important to check the specific list of covered conditions in your policy.',
                },
                {
                    question:
                        'How is critical illness cover different from life insurance?',
                    answer: 'Critical illness cover provides a payout upon diagnosis of a serious health condition, while life insurance provides a payout upon the policyholder’s death. Critical illness cover focuses on providing financial support during the policyholder’s life, specifically when facing severe health challenges.',
                },
                {
                    question:
                        'Can I get critical illness cover if I have a pre-existing medical condition?',
                    answer: 'Yes, you can still obtain critical illness cover with a pre-existing medical condition, but it may affect your premiums and the terms of your policy. Some conditions might be excluded from coverage, so it is important to disclose all health information accurately during the application process.',
                },
                {
                    question:
                        'How do I determine the amount of critical illness cover I need?',
                    answer: 'The amount of cover you need depends on your financial obligations, such as mortgage payments, household bills, and potential medical expenses. Consider your income, savings, and the financial needs of your dependents when selecting your coverage amount. Consulting with a financial advisor can also help you determine the appropriate level of cover for your situation.',
                },
            ],
        },
        residentialbuildinginsurance: {
            name: 'Residential Building Insurance',
            firstPara:
                'Residential building insurance is an essential safeguard for homeowners, providing financial protection against damage to the structure of your home. This type of insurance covers the cost of repairing or rebuilding your property if it is damaged by unforeseen events such as fire, floods, storms, or vandalism. Having adequate building insurance ensures that you are not left to bear the financial burden of extensive repairs or a complete rebuild, which can be incredibly costly and stressful.',
            secondPara:
                'A standard building insurance policy typically covers the main structure of your home, including the roof, walls, floors, and permanent fixtures such as kitchens and bathrooms. It also extends to outbuildings like garages, sheds, and fences. Additionally, some policies may include coverage for alternative accommodation if your home becomes uninhabitable due to an insured event. This means that while repairs are being carried out, you and your family have a place to stay, further reducing the disruption and inconvenience caused by such events.',
            image: '/images/protection_buildinginsurance_main.svg',
            card1Image: '/images/residential5.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                ' Covers the cost of repairing or rebuilding your home in case of damage from events like fire, floods, and storms.',
            card2Image: '/images/residential6.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                ' Ensures you have coverage for alternative accommodation if your home becomes uninhabitable due to an insured event.',
            description:
                'Securing a commercial business loan typically involves a detailed application process where lenders assess the financial health of the business, including credit history, cash flow, and overall business plan. The terms and interest rates of these loans can vary widely based on factors such as the size of the loan, the duration of the repayment period, and the creditworthiness of the borrower. Businesses may benefit from consulting with financial advisors or loan specialists to navigate the loan options available and choose the best financing solution for their specific needs.',
            image1: '/images/protection3.svg',
            image2: '/images/protection4.svg',
            faqs: [
                {
                    question: 'What does residential building insurance cover?',
                    answer: 'Residential building insurance covers the cost of repairing or rebuilding the structure of your home if it is damaged by insured events such as fire, flood, storm, or vandalism. It typically includes the main structure, permanent fixtures, and outbuildings like garages and sheds.',
                },
                {
                    question:
                        'How do I determine the rebuild value of my home?',
                    answer: 'The rebuild value is the cost of completely rebuilding your property from scratch, including demolition, site clearance, and professional fees. It is different from the market value of your home. You can use online calculators or seek professional advice to estimate this value accurately.',
                },
                {
                    question: 'Is building insurance mandatory in the UK?',
                    answer: 'While building insurance is not legally required, most mortgage lenders will insist on it as a condition of the loan. This ensures that their investment is protected in the event of damage to the property.',
                },
                {
                    question:
                        'Can I get building insurance if my property is at high risk of flooding?',
                    answer: 'Yes, it is possible to get building insurance for properties at high risk of flooding, but it may come with higher premiums and excesses. Some insurers specialize in high-risk properties, and the government-backed Flood Re scheme helps make flood insurance more affordable.',
                },
                {
                    question: 'What should I do if I need to make a claim?',
                    answer: 'If you need to make a claim, contact your insurer as soon as possible to report the damage and start the claims process. Document the damage with photographs and keep receipts for any emergency repairs you undertake. Your insurer will guide you through the required steps and any documentation needed.',
                },
            ],
        },
        contentsinsurance: {
            name: 'Contents Insurance',
            firstPara:
                'Contents insurance is a vital safeguard for homeowners and renters in the UK, designed to protect personal belongings within a property against risks such as theft, fire, flooding, and other unforeseen events. This type of insurance covers items like furniture, electronics, clothing, and even kitchen appliances, providing peace of mind that your possessions are protected financially. Whether you own or rent your home, ensuring you have adequate contents insurance is essential for recovering the cost of replacing or repairing items in the event of damage or loss.',
            secondPara:
                'Policies can vary significantly, so it’s important to understand what your contents insurance covers. Most policies will protect against common perils, but additional coverage might be necessary for high-value items like jewelry, art, or collectibles. Some insurers offer optional extras, such as accidental damage cover, which can be beneficial for families with children or pets. It’s also wise to check if the policy includes new-for-old replacement, which ensures that you receive the full replacement cost for damaged or stolen items, rather than their depreciated value.',
            image: '/images/protection_contentsinsurance_main.svg',
            card1Image: '/images/residential7.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                'Access to a range of loan products tailored to various business needs, from short-term operational expenses to long-term investments.',
            card2Image: '/images/residential8.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                'Provides reassurance that your possessions are protected, reducing stress and uncertainty in the event of an incident.',
            description:
                'When selecting a contents insurance policy, consider the total value of your belongings to determine the amount of coverage you need. Conducting a thorough home inventory can help in estimating this accurately. Comparing quotes from different insurers is essential to find a policy that fits your budget and provides the best coverage for your needs. Regularly reviewing your policy is also important, especially after significant purchases or lifestyle changes, to ensure that your coverage remains adequate and up-to-date.',
            image1: '/images/protection3.svg',
            image2: '/images/protection4.svg',
            faqs: [
                {
                    question: 'What is contents insurance?',
                    answer: 'Contents insurance is a type of policy that covers the personal belongings within your home against risks such as theft, fire, flooding, and other types of damage. It ensures that you can repair or replace items if they are damaged or stolen.',
                },
                {
                    question: 'What does contents insurance cover?',
                    answer: 'Contents insurance typically covers items like furniture, electronics, clothing, and kitchen appliances. Policies may also cover personal items you carry outside the home and offer additional protection for high-value items, though specifics can vary between insurers.',
                },
                {
                    question: 'Do I need contents insurance if I rent my home?',
                    answer: 'Yes, renters should have contents insurance to protect their personal belongings. While your landlord is responsible for insuring the building, your possessions inside the property are your responsibility.',
                },
                {
                    question: 'How do I calculate the value of my contents?',
                    answer: 'Conducting a home inventory is the best way to calculate the value of your contents. List all your belongings and estimate their replacement cost, ensuring you include everything from furniture to smaller items like clothing and kitchenware.',
                },
                {
                    question:
                        'Can I add accidental damage cover to my contents insurance?',
                    answer: 'Yes, many insurers offer the option to add accidental damage cover to your contents insurance policy. This additional coverage protects against unexpected accidents, such as spilling a drink on your laptop or breaking a valuable piece of furniture.',
                },
            ],
        },
        incomeandaccidentprotection: {
            name: 'Income and accident protection',
            firstPara:
                'Income and accident protection insurance in the UK provides crucial financial support in case of unexpected events that result in loss of income or incur medical expenses. These policies are designed to safeguard individuals and families by providing a replacement income or lump sum payout if the policyholder becomes unable to work due to illness, injury, or disability. This insurance ensures that essential expenses such as mortgage payments, bills, and living costs can still be met during periods of financial uncertainty.',
            secondPara:
                'There are various types of income and accident protection policies available to cater to different needs. Income protection insurance, for example, replaces a portion of the policyholder’s income if they are unable to work due to illness or injury. This coverage typically continues until the individual can return to work or reaches retirement age. Accident protection insurance, on the other hand, provides a lump sum payment if the policyholder suffers a specified injury or accident, helping to cover medical expenses or other financial obligations that arise as a result of the accident.',
            image: '/images/incomeandaccidentmain.svg',
            card1Image: '/images/residential3.svg',
            card1Span: 'Financial Security:',
            card1Text:
                'Provides a financial safety net for your loved ones, covering expenses such as mortgages, bills, and education costs.',
            card2Image: '/images/residential4.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                'Ensures that your family is protected from financial hardship in the event of your death.',
            description:
                'When selecting a life insurance policy, it’s essential to consider factors such as the amount of coverage needed, the length of the policy, and any additional benefits that may be required. Comparing quotes from different insurers can help you find the best policy to fit your budget and needs. It’s also advisable to review your policy periodically to ensure it remains adequate as your circumstances change, such as after significant life events like marriage, the birth of a child, or purchasing a home.',
            image1: '/images/protection1.svg',
            image2: '/images/protection2.svg',
            faqs: [
                {
                    question: 'What is income protection insurance?',
                    answer: 'Income protection insurance replaces a portion of your income if you are unable to work due to illness or injury. It provides financial support until you can return to work or reach retirement age.',
                },
                {
                    question:
                        'Who should consider income protection insurance?',
                    answer: 'Anyone who relies on their income to cover living expenses should consider income protection insurance. It’s particularly valuable for self-employed individuals and those without substantial sick pay benefits from their employer.',
                },
                {
                    question: 'What does accident protection insurance cover?',
                    answer: 'Accident protection insurance provides a lump sum payment if you suffer a specified injury or accident. This can help cover medical expenses, rehabilitation costs, or other financial needs that arise as a result of the accident.',
                },
                {
                    question:
                        'Can I claim on both income protection and accident protection insurance?',
                    answer: 'Yes, it’s possible to have both income protection and accident protection insurance policies. Each policy serves a different purpose: income protection covers lost income due to illness or injury, while accident protection provides a lump sum payout for specified injuries or accidents.',
                },
                {
                    question:
                        'Are there waiting periods before benefits are paid out?',
                    answer: 'Yes, income protection and accident protection policies often have waiting periods before benefits are paid out. This waiting period can vary depending on the policy terms and typically ranges from a few weeks to several months. It’s important to review the waiting period carefully when selecting a policy to ensure it aligns with your financial needs and circumstances.',
                },
            ],
        },
        landlordinsurance: {
            name: 'Landlord Insurance',
            firstPara:
                'Landlord insurance in the UK is essential for property owners renting out residential or commercial properties. Unlike standard home insurance, landlord insurance provides specific coverage to protect landlords from financial losses associated with renting out their properties. This type of insurance typically includes buildings insurance to cover the structure of the property against risks such as fire, flooding, or vandalism. It may also include contents insurance for furnishings and fixtures provided by the landlord, and liability insurance to protect against claims from tenants or third parties injured on the property.',
            secondPara:
                'There are different levels of landlord insurance policies available, ranging from basic to comprehensive coverage. Basic policies usually cover essential risks such as fire and theft, while more comprehensive policies may include additional protections like rent guarantee insurance, which compensates landlords if tenants fail to pay rent. Landlord insurance is crucial for safeguarding rental income and investments, providing peace of mind that potential financial losses due to unforeseen circumstances are covered.',
            image: '/images/landlorninsurancemain.svg',
            card1Image: '/images/residential5.svg',
            card1Span: 'Property Protection:',
            card1Text:
                'Covers damage to the building caused by fire, storms, vandalism, or tenants, ensuring your investment remains secure.',
            card2Image: '/images/residential6.svg',
            card2Span: 'Loss of Rent Coverage:',
            card2Text:
                'Provides compensation if the property becomes uninhabitable due to covered events, helping you maintain financial stability.',
            description:
                'When selecting a landlord insurance policy, consider factors such as building coverage, contents coverage, liability protection, and rent guarantee options. Comparing different policies and understanding exclusions is essential to ensure comprehensive protection. Regularly reviewing and updating your policy can help keep up with changes in property value, rental income, and legal requirements.',
            image1: '/images/protection1.svg',
            image2: '/images/protection2.svg',
            faqs: [
                {
                    question: 'What does landlord insurance cover?',
                    answer: 'Landlord insurance typically covers buildings insurance (structure), contents insurance (furnishings), and liability insurance (legal claims). Additional options may include rent guarantee insurance and emergency assistance cover.',
                },
                {
                    question:
                        'Do I need landlord insurance if I have a standard home insurance policy?',
                    answer: 'Yes, standard home insurance policies do not provide adequate coverage for rental properties. Landlord insurance is specifically designed to cover risks associated with renting out properties and protecting rental income.',
                },
                {
                    question: 'What is rent guarantee insurance?',
                    answer: 'Rent guarantee insurance reimburses landlords for lost rental income if tenants fail to pay rent. This coverage is particularly beneficial for landlords who rely on rental income to cover mortgage payments or other financial obligations.',
                },
                {
                    question: 'How much does landlord insurance cost?',
                    answer: 'The cost of landlord insurance varies depending on factors such as the type of property, location, level of coverage, and insurer. It’s advisable to obtain quotes from multiple providers to find a competitive rate.',
                },
                {
                    question:
                        'Can I get landlord insurance with multiple properties?',
                    answer: 'Yes, many insurers offer policies that can cover multiple properties under a single landlord insurance policy. This can streamline administration and potentially reduce costs compared to insuring each property separately.',
                },
            ],
        },
        commercialinsurance: {
            name: 'Commercial Insurance',
            firstPara:
                'Commercial insurance in the UK is essential for protecting businesses from various risks and liabilities that could impact their operations and financial stability. These insurance policies are tailored to meet the specific needs of businesses across different industries, offering coverage for property damage, liability claims, business interruption, and more. Whether you run a small local business or a large corporation, having the right commercial insurance can provide peace of mind and ensure that your business can continue to thrive even in challenging circumstances.',
            secondPara:
                'There are several types of commercial insurance policies available to UK businesses. Property insurance, for example, protects your business premises, equipment, and inventory against risks such as fire, theft, and natural disasters. Liability insurance covers legal costs and compensation payments if your business is sued for negligence, injury, or property damage caused to third parties. Business interruption insurance helps cover lost income and ongoing expenses if your business operations are interrupted due to covered events like fires or floods.',
            image: '/images/commercialinsurancemain.svg',
            card1Image: '/images/residential1.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                ' Covers the cost of repairing or rebuilding your home in case of damage from events like fire, floods, and storms.',
            card2Image: '/images/residential2.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                ' Ensures you have coverage for alternative accommodation if your home becomes uninhabitable due to an insured event.',
            description:
                'Securing a commercial business loan typically involves a detailed application process where lenders assess the financial health of the business, including credit history, cash flow, and overall business plan. The terms and interest rates of these loans can vary widely based on factors such as the size of the loan, the duration of the repayment period, and the creditworthiness of the borrower. Businesses may benefit from consulting with financial advisors or loan specialists to navigate the loan options available and choose the best financing solution for their specific needs.',
            image1: '/images/protection3.svg',
            image2: '/images/protection4.svg',
            faqs: [
                {
                    question: 'What does commercial insurance cover?',
                    answer: 'Commercial insurance can cover various aspects of business operations, including property damage, liability claims, business interruption, employee injuries, and professional indemnity.',
                },
                {
                    question: 'Why do businesses need commercial insurance?',
                    answer: 'Businesses need commercial insurance to protect themselves from financial losses caused by unexpected events, lawsuits, or natural disasters that could disrupt operations and impact profitability.',
                },
                {
                    question: 'How is commercial insurance premium calculated?',
                    answer: 'Premiums are typically based on factors such as the size and location of your business, the industry you operate in, the level of coverage required, and your claims history. Insurance providers assess these factors to determine the level of risk associated with insuring your business.',
                },
                {
                    question:
                        'Can I bundle different types of commercial insurance policies?',
                    answer: 'Yes, many insurers offer package policies or bundles that combine various types of coverage, such as property insurance, liability insurance, and business interruption insurance. Bundling policies can often result in cost savings and simplified management.',
                },
                {
                    question:
                        'What should I do if I need to make a claim on my commercial insurance policy?',
                    answer: 'If you need to make a claim, contact your insurance provider as soon as possible and provide all necessary documentation to support your claim. Your insurer will guide you through the claims process, including any inspections or assessments required. It’s important to act promptly to ensure your claim is processed efficiently.',
                },
            ],
        },
        privatemedicalinsurance: {
            name: 'Private Medical Insurance',
            firstPara:
                'Private medical insurance (PMI) in the UK offers individuals and families the peace of mind that comes with access to private healthcare services. With PMI, policyholders can benefit from reduced waiting times for consultations, diagnostic tests, and treatments, compared to the National Health Service (NHS). This means faster access to medical specialists and advanced treatment options, which can significantly improve health outcomes and patient satisfaction. Additionally, PMI often includes access to private hospitals and clinics, offering a higher standard of comfort and personalized care.',
            secondPara:
                'One of the key advantages of private medical insurance is the ability to choose when and where you receive treatment. This flexibility allows policyholders to schedule appointments and procedures at times that are most convenient for them, avoiding the often lengthy NHS waiting lists. Furthermore, PMI policies can cover a wide range of services, including inpatient and outpatient care, mental health support, physiotherapy, and elective surgeries. Some policies also offer additional benefits such as dental care, optical services, and alternative therapies, providing comprehensive healthcare coverage tailored to individual needs.',
            image: '/images/privatemedicalinsurancemain.svg',
            card1Image: '/images/residential7.svg',
            card1Span: 'Financial Protection:',
            card1Text:
                'Access to a range of loan products tailored to various business needs, from short-term operational expenses to long-term investments.',
            card2Image: '/images/residential8.svg',
            card2Span: 'Peace of Mind:',
            card2Text:
                'Provides reassurance that your possessions are protected, reducing stress and uncertainty in the event of an incident.',
            description:
                'When selecting a contents insurance policy, consider the total value of your belongings to determine the amount of coverage you need. Conducting a thorough home inventory can help in estimating this accurately. Comparing quotes from different insurers is essential to find a policy that fits your budget and provides the best coverage for your needs. Regularly reviewing your policy is also important, especially after significant purchases or lifestyle changes, to ensure that your coverage remains adequate and up-to-date.',
            image1: '/images/protection3.svg',
            image2: '/images/protection4.svg',
            faqs: [
                {
                    question: 'What is private medical insurance?',
                    answer: 'Private medical insurance (PMI) is a type of health insurance that provides coverage for private healthcare services, allowing policyholders to access treatments more quickly and at private facilities, which often offer enhanced comfort and personalized care.',
                },
                {
                    question: 'What does private medical insurance cover?',
                    answer: 'Coverage varies by policy, but typically includes inpatient and outpatient care, consultations with specialists, diagnostic tests, surgeries, and sometimes additional services such as mental health support, physiotherapy, dental care, and optical services.',
                },
                {
                    question: 'How much does private medical insurance cost?',
                    answer: 'The cost of PMI depends on factors such as the level of coverage, the policyholder’s age, medical history, and lifestyle. Premiums can range from affordable plans with basic coverage to more expensive plans offering comprehensive benefits.',
                },
                {
                    question:
                        'Can I use private medical insurance alongside the NHS?',
                    answer: 'Yes, PMI is designed to complement NHS services. Policyholders can choose to use private insurance for certain treatments while still accessing NHS care for others, ensuring comprehensive healthcare coverage.',
                },
                {
                    question:
                        'How do I choose the right private medical insurance plan?',
                    answer: 'To choose the right plan, assess your healthcare needs, budget, and any specific services you may require. Comparing different policies, understanding their coverage and exclusions, and consulting with a healthcare insurance advisor can help you make an informed decision.',
                },
            ],
        },
    };

    const toggleFAQ = (index: any) => {
        setActiveIndex(index === activeIndex ? null : index);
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
            className="w-full overflow-hidden"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
        >
            {/* Hero Section */}
            <div className="relative w-full h-[40vh] lg:h-[60vh] overflow-hidden bg-[#001C6A]">
                {/* Image Transition with Zoom-In Effect */}
                {images.map((img, i) => (
                    <motion.img
                        key={i}
                        src={img}
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1 }}
                        animate={
                            index === i
                                ? { opacity: 1, scale: 1.1 }
                                : { opacity: 0, scale: 1 }
                        }
                        transition={{ duration: 3, ease: 'easeOut' }}
                    />
                ))}

                <div className="absolute inset-0 blue-linear"></div>

                <div className="px-5 py-12 md:px-10 lg:px-20 lg:pt-20 absolute inset-0 z-20">
                    <div className="flex flex-col gap-6 md:gap-12 sm:w-full md:w-full">
                        <div className="flex">
                            <p className="text-base md:text-xl text-white font-medium">
                                Home
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                Protections
                            </p>
                            <p className="text-base md:text-xl text-white font-medium mx-4">
                                |
                            </p>
                            <p className="text-base md:text-xl text-white font-medium">
                                {insuranceType?.[activeTab]?.name || ''}
                            </p>
                        </div>

                        <motion.p
                            className="text-4xl md:text-6xl font-medium text-white"
                            initial={{ opacity: 0, x: -200 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        >
                            {insuranceType?.[activeTab]?.name || ''}
                        </motion.p>

                        <a
                            href="/contact"
                            className="app-secondary-button-fill h-12 w-fit !text-black !bg-[#F0B72C]"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-20 pt-10 lg:pt-10">
                {/* Tabs Section */}
                <div className={`w-full ${tabsWidth} relative`}>
                    <div className="flex items-center justify-center">
                        {/* Left Navigation Button */}
                        <button
                            className="absolute left-0"
                            onClick={prevSlide}
                            disabled={startIndex === 0}
                            style={{
                                visibility:
                                    startIndex === 0 ? 'hidden' : 'visible',
                            }}
                        >
                            <FaChevronLeft
                                size={20}
                                className="text-[#001C6A]"
                            />
                        </button>

                        {/* Tabs */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={startIndex}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                                className="flex flex-wrap justify-start p-2 w-full overflow-auto bg-[#F5F5F7]"
                            >
                                {tabs
                                    .slice(
                                        startIndex,
                                        startIndex + visibleItems
                                    )
                                    .map((tab) => (
                                        <button
                                            key={tab.id}
                                            className={`text-gray-500 px-1 md:px-6 py-2 rounded font-medium text-xs md:text-base transition-all duration-200 ease-linear ${
                                                activeTab === tab.id
                                                    ? '!text-[#001C6A] bg-white'
                                                    : ''
                                            }`}
                                            onClick={() => setActiveTab(tab.id)}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                            </motion.div>
                        </AnimatePresence>

                        {/* Right Navigation Button */}
                        <button
                            className="absolute right-0 md:right-5 bg-transparent"
                            onClick={nextSlide}
                            disabled={startIndex + visibleItems >= tabs.length}
                            style={{
                                visibility:
                                    startIndex + visibleItems >= tabs.length
                                        ? 'hidden'
                                        : 'visible',
                            }}
                        >
                            <FaChevronRight
                                size={20}
                                className="text-[#001C6A]"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="w-full px-4 md:px-10 lg:px-20">
                <div className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="md:pr-12 items-center mt-2">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -500 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -500 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            >
                                <h2 className="text-2xl md:text-4xl font-medium text-[#020817] mb-9">
                                    {insuranceType?.[activeTab]?.name}
                                </h2>
                                <motion.p
                                    className="text-[#64748b] text-[17px] mb-8"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                >
                                    {insuranceType?.[activeTab]?.firstPara}
                                </motion.p>
                                <AnimatePresence>
                                    {showMore && (
                                        <motion.p
                                            className="text-[#64748b] text-[17px] mb-6"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{
                                                duration: 0.5,
                                                delay: 0.3,
                                            }}
                                        >
                                            {
                                                insuranceType?.[activeTab]
                                                    ?.secondPara
                                            }
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                                {!showMore && (
                                    <motion.button
                                        className="px-4 py-2 bg-[#001C6A] rounded text-white font-semibold"
                                        whileHover={{ scale: 1.05 }}
                                        onClick={() => setShowMore(!showMore)}
                                    >
                                        Learn More
                                    </motion.button>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <div className="flex justify-center items-center">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeTab}
                                src={insuranceType?.[activeTab]?.image}
                                alt="House in hands"
                                className="w-full rounded-md"
                                initial={{ opacity: 0, x: 500 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 500 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            />
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                <div className="p-8 bg-[#EDF0FF] lg:h-auto relative overflow-hidden">
                    <motion.img
                        src={insuranceType?.[activeTab]?.card1Image}
                        alt="House in hands"
                        className="mb-2"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            ease: 'easeOut',
                            delay: 0.1,
                        }}
                    />
                    <motion.p
                        className="text-[18px] font-normal"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                            ease: 'easeOut',
                        }}
                    >
                        <span className="text-[#001C6A]">
                            {insuranceType?.[activeTab]?.card1Span}
                        </span>{' '}
                        {insuranceType?.[activeTab]?.card1Text}
                    </motion.p>
                </div>
                <div className="p-8 bg-[#EDF0FF] lg:h-auto relative overflow-hidden">
                    <motion.img
                        src={insuranceType?.[activeTab]?.card2Image}
                        alt="House in hands"
                        className="mb-2"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            ease: 'easeOut',
                            delay: 0.1,
                        }}
                    />
                    <motion.p
                        className="text-[18px] font-normal"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.3,
                            ease: 'easeOut',
                        }}
                    >
                        <span className="text-[#001C6A]">
                            {insuranceType?.[activeTab]?.card2Span}
                        </span>{' '}
                        {insuranceType?.[activeTab]?.card2Text}
                    </motion.p>
                </div>
            </div>

            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 text-[#64748b] text-[16px]">
                <p>{insuranceType?.[activeTab]?.description}</p>
            </div>
            <div className="container min-w-full pb-12 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                    initial={{ opacity: 0, x: -200 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <img
                        src={insuranceType?.[activeTab]?.image1}
                        alt="House in hands"
                        className="w-full"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 200 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <img
                        src={insuranceType?.[activeTab]?.image2}
                        alt="House in hands"
                        className="w-full"
                    />
                </motion.div>
            </div>
            <ParallexContent
                title="We`re delivering the best customer experience"
                button="Contact us"
            />

            {/* FAQ Section */}
            <div className="bg-[#1C1C1C] text-white flex flex-col py-16 px-4 md:px-10 lg:px-20">
                <motion.h1
                    className="text-3xl sm:text-4xl md:text-5xl font-medium mb-12 md:mb-14"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Frequently Asked Questions
                </motion.h1>
                <div className="w-full space-y-4">
                    {insuranceType?.[activeTab]?.faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="border-b border-gray-700 pb-4 last:border-b-0 w-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                            <div
                                className="flex justify-between items-center cursor-pointer p-3 sm:p-4"
                                onClick={() => toggleFAQ(index)}
                            >
                                <h2
                                    className={`text-lg sm:text-xl font-medium transition-colors duration-300 ${
                                        index === activeIndex
                                            ? 'text-primary-300'
                                            : 'text-white'
                                    }`}
                                >
                                    {faq.question}
                                </h2>
                                <motion.button
                                    initial={{ rotate: 0 }}
                                    animate={{
                                        rotate: index === activeIndex ? 45 : 0,
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <FiPlus size={20} />
                                </motion.button>
                            </div>
                            {index === activeIndex && (
                                <motion.p
                                    className="mt-3 text-[#FFFFFFB2] text-base sm:text-lg md:text-xl px-4"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {faq.answer}
                                </motion.p>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="w-full bg-[#001C6A] py-3 px-3 md:px-10 lg:px-20  md:flex justify-between items-center">
                <h1 className="text-3xl md:text-[32px] text-white">
                    <span className="text-[#F0B72C]">Contact </span> with us for{' '}
                    <br />
                    any advice
                </h1>
                <div className="lg:pe-10 mt-5 md:mt-0">
                    <a
                        href="phone:0190 8046 306"
                        className="text-2xl lg:text-[32px] md:mb-2 text-[#F0B72C]"
                    >
                        0190 8046 306
                    </a>
                    <p className="text-lg lg:text-2xl text-white">
                        Need help? Call us now
                    </p>
                </div>
            </div>
            <TestimonialsCarousel />
            <BackToTop />
        </motion.div>
    );
};

export default Protection;
