import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

//
import {
    emailRegex,
    fullNameRegex,
    phoneNumberRegex,
} from 'services/constants/regex';
import { routes } from 'services/constants/routes';
import {
    checkSource,
    register,
    requestVerification,
    verifySourceOTP,
} from 'services/repository/authentication';
import {
    IAddress,
    type IPlace,
    findPlaces,
    getPlaceDetail,
} from 'services/repository/address';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';
import { countryCode } from 'services/constants';
import { getMinDob } from 'services/repository/utils';
import { Logo } from 'src/app/components/logo';

//
export default () => {
    const [data, setData] = useState<Record<string, string>>({});
    const [step, setStep] = useState(0);
    const [otpSent, setOTPSent] = useState(false);
    const [inputText, setInputText] = useState('');
    const [places, setPlaces] = useState<IPlace[]>([]);
    const [placeId, setPlaceId] = useState('');
    const [localAddress, setLocalAddress] =
        useState<Omit<IAddress, 'addressId'>>();
    const navigate = useNavigate();

    const form = useMemo(
        () =>
            (
                ({
                    0: {
                        firstName: {
                            label: 'First Name',
                            placeHolder: 'Enter your first name',
                            type: 'text',
                            required: true,
                            value: data?.firstName || '',
                            requiredLabel: 'Please enter your first name',
                            validations: [
                                {
                                    type: 'regex',
                                    validate: fullNameRegex,
                                    message: 'Invalid first name',
                                },
                            ],
                        },
                        lastName: {
                            label: 'Last Name',
                            placeHolder: 'Enter your last name',
                            type: 'text',
                            required: true,
                            value: data?.lastName || '',
                            requiredLabel: 'Please enter your last name',
                            validations: [
                                {
                                    type: 'regex',
                                    validate: fullNameRegex,
                                    message: 'Invalid last name',
                                },
                            ],
                        },
                        dob: {
                            label: 'Date of birth',
                            placeHolder: 'Select your DOB',
                            type: 'date',
                            required: true,
                            value: data?.dob || '',
                            requiredLabel: 'Please select your DOB',
                            max: getMinDob(),
                        },
                    },
                    1: {
                        email: {
                            label: 'Email',
                            placeHolder: 'Enter your email',
                            type: 'text',
                            required: true,
                            value: data?.email || '',
                            requiredLabel: 'Please enter your email',
                            validations: [
                                {
                                    type: 'regex',
                                    validate: emailRegex,
                                    message: 'Invalid email',
                                },
                                {
                                    type: 'function',
                                    validate: (payload) =>
                                        checkSource({ email: payload.email }),
                                },
                            ],
                        },
                        phoneNumber: {
                            label: 'Phone number',
                            placeHolder: 'Enter your phone number',
                            type: 'text',
                            required: true,
                            value: data?.phoneNumber || '',
                            requiredLabel: 'Please enter your phone number',
                            startIcon: (
                                <p className="pl-4 whitespace-nowrap">🇬🇧 +44</p>
                            ),
                            validations: [
                                {
                                    type: 'regex',
                                    validate: phoneNumberRegex,
                                    message: 'Invalid phone number',
                                },
                                {
                                    type: 'function',
                                    validate: (payload) =>
                                        checkSource({
                                            phoneNumber: `${countryCode}${payload.phoneNumber}`,
                                        }),
                                },
                            ],
                        },
                    },
                    2: {
                        label: {
                            type: 'label',
                            label: `We send a code to ${data.email} and ${countryCode}${data.phoneNumber}`,
                            alignClass: 'text-center text-gray-500 mx-auto',
                        },
                        emailOTP: {
                            label: 'Email OTP',
                            placeHolder: 'Enter email OTP',
                            type: 'otp',
                            length: 6,
                            layoutClass: 'w-fit mx-auto',
                            required: true,
                            value: data?.emailOTP || '',
                            requiredLabel: 'Please enter your email OTP',
                            validations: [
                                {
                                    type: 'function',
                                    validate: (payload) =>
                                        verifySourceOTP({
                                            source: data.email,
                                            otp: payload.emailOTP,
                                        }),
                                },
                            ],
                        },
                        phoneOTP: {
                            label: 'Phone number verification code',
                            placeHolder: 'Phone Number OTP',
                            type: 'otp',
                            length: 6,
                            layoutClass: 'w-fit mx-auto',
                            required: true,
                            value: data?.phoneOTP || '',
                            requiredLabel: 'Please enter your phone OTP',
                            validations: [
                                {
                                    type: 'function',
                                    validate: (payload) =>
                                        verifySourceOTP({
                                            source: `${countryCode}${data.phoneNumber}`,
                                            otp: payload.phoneOTP,
                                        }),
                                },
                            ],
                        },
                    },
                    3: {
                        findAddress: {
                            label: 'Find your address',
                            type: 'autocomplete',
                            options: places.map((p) => ({
                                id: p.place_id,
                                label: p.description,
                            })),
                            disableFilter: true,
                            onChange: (field) => {
                                if (field.id) {
                                    setPlaceId(field.value);
                                } else {
                                    setInputText(field.value);
                                }
                            },
                            value: data?.findAddress || inputText,
                            required: true,
                            requiredLabel: 'Please find your address here',
                            alignClass: 'col-span-2',
                        },
                        doorNo: {
                            label: 'Door No',
                            placeHolder: 'Enter your door no',
                            type: 'text',
                            required: true,
                            value: data?.doorNo || localAddress?.doorNo || '',
                            requiredLabel: 'Please enter door no',
                        },
                        street: {
                            label: 'Address line 2',
                            placeHolder: 'Enter your street',
                            type: 'text',
                            required: true,
                            value: data?.street || localAddress?.street || '',
                            requiredLabel: 'Please enter street',
                        },
                        city: {
                            label: 'City',
                            placeHolder: 'Enter your city',
                            type: 'text',
                            required: true,
                            value: data?.city || localAddress?.city || '',
                            requiredLabel: 'Please enter city',
                        },
                        state: {
                            label: 'State',
                            placeHolder: 'Enter your state',
                            type: 'text',
                            required: true,
                            value: data?.state || localAddress?.state || '',
                            requiredLabel: 'Please enter state',
                        },
                        zipCode: {
                            label: 'Zip code',
                            placeHolder: 'Enter your zip code',
                            type: 'text',
                            required: true,
                            value: data?.zipCode || localAddress?.zipCode || '',
                            requiredLabel: 'Please enter zip code',
                        },
                        country: {
                            label: 'Country',
                            placeHolder: 'Enter your country',
                            type: 'text',
                            required: true,
                            value: data?.country || localAddress?.country || '',
                            requiredLabel: 'Please enter country',
                        },
                    },
                    4: {
                        gasExp: {
                            label: 'Gas expiry date',
                            placeHolder: 'Enter gas expiry date',
                            type: 'date',
                            value: data?.gasExp || '',
                        },
                        buildingInsuranceExp: {
                            label: 'Building insurance expiry date',
                            placeHolder: 'Enter building insurance expiry date',
                            type: 'date',
                            value: data?.buildingInsuranceExp || '',
                        },
                        eCertificateExp: {
                            label: 'E certificate expiry date',
                            placeHolder: 'Enter e certificate expiry date',
                            type: 'date',
                            value: data?.eCertificateExp || '',
                        },
                        epcExp: {
                            label: 'EPC expiry date',
                            placeHolder: 'Enter gas expiry date',
                            type: 'date',
                            value: data?.epcExp || '',
                        },
                    },
                }) as Record<string, Record<string, IFormField>>
            )[step],
        [step, places?.length, localAddress, inputText, data]
    );

    const previous = () => {
        if (step === 0) navigate(-1);
        else setStep((prev) => prev - 1);
    };

    const requestOTP = async (payload: {
        email: string;
        phoneNumber: string;
    }) => {
        await requestVerification(payload);
    };

    const call = async (payload: ILargeRecord) => {
        setData((prev) => ({ ...payload, ...prev }));
        if (step === 5) {
            const res = await register({
                firstName: data.firstName,
                lastName: data.lastName,
                dob: data.dob,
                email: data.email,
                phoneNumber: `${countryCode}${data.phoneNumber}`,
                emailOTP: data.emailOTP,
                phoneOTP: data.phoneOTP,
                doorNo: data.doorNo,
                street: data.street,
                city: data.city,
                state: data.state,
                zipCode: data.zipCode,
                country: data.country,
                gasExp: data.gasExp,
                buildingInsuranceExp: data.buildingInsuranceExp,
                eCertificateExp: data.eCertificateExp,
                epcExp: data.epcExp,
                latitude: data.latitude,
                longitude: data.longitude,
            });
            if (!res.error) {
                navigate(routes.registerComplete);
            }
            return !res.error;
        } else if (step === 1) {
            if (!otpSent) {
                await requestOTP({
                    email: payload.email,
                    phoneNumber: `${countryCode}${payload.phoneNumber}`,
                });
                setOTPSent(true);
            }
            setStep((prev) => prev + 1);
            return false;
        } else {
            setStep((prev) => prev + 1);
            return false;
        }
    };

    useEffect(() => {
        if (inputText) {
            const timer = setTimeout(() => {
                findPlaces(inputText).then((res) => setPlaces(res));
            }, 500);

            return () => {
                clearTimeout(timer);
            };
        }
    }, [inputText]);

    useEffect(() => {
        if (placeId) {
            getPlaceDetail(placeId).then((res) => {
                let doorNo = '';
                let street = '';
                let city = '';
                let state = '';
                let country = '';
                let zipCode = '';

                const location = res.geometry.location;

                for (const component of res.address_components) {
                    const componentType = component.types[0];

                    switch (componentType) {
                        case 'street_number':
                            doorNo = component.long_name;
                            break;

                        case 'route':
                            street = component.long_name;
                            break;

                        case 'locality':
                            city = component.long_name;
                            break;

                        case 'postal_town':
                            city = component.long_name;
                            break;

                        case 'administrative_area_level_1':
                            state = component.long_name;
                            break;

                        case 'country':
                            country = component.long_name;
                            break;

                        case 'postal_code':
                            zipCode = component.long_name;
                            break;

                        case 'postal_code_suffix':
                            zipCode += `-${component.long_name}`;
                            break;
                    }
                }

                setLocalAddress({
                    doorNo,
                    street,
                    city,
                    state,
                    country,
                    zipCode,
                    latitude: location.lat,
                    longitude: location.lng,
                });
                setData((prev) => ({
                    ...prev,
                    latitude: location.lat,
                    longitude: location.lng,
                }));
            });
        }
    }, [placeId]);

    useEffect(() => {
        document.documentElement.style.setProperty(
            '--scale-factor',
            window.devicePixelRatio.toString()
        );
        if (window.devicePixelRatio >= 1 && window.innerWidth > 768) {
            const scale = 1 / window.devicePixelRatio;
            document.body.style.zoom = `${scale}`;
        }
    }, []);

    return (
        <div className="flex flex-col gap-5 items-center justify-center h-screen w-screen">
            <div className="max-w-lg w-full flex flex-col gap-2 app-container !p-0 overflow-hidden">
                <div className="flex flex-col gap-2 items-center justify-center p-5 bg-primary-500 text-white">
                    <Logo />
                    <p className="text-2xl">
                        {
                            {
                                0: 'Personal Information',
                                1: 'Contact Details',
                                2: 'Contact Verification',
                                3: 'Address',
                                4: 'Additional Account Setup',
                                5: 'Review Your Information',
                            }[step]
                        }
                    </p>
                </div>
                <div className="flex flex-col gap-2 app-container">
                    {step === 5 ? (
                        <div className="flex flex-col gap-2 divide-y-1 divide-dashed bg-gray-50 p-2 px-4 rounded-md">
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">Name</span> :{' '}
                                {`${data.firstName} ${data.lastName}`}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">
                                    Date of birth
                                </span>{' '}
                                : {data.dob}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">Email</span> :{' '}
                                {data.email}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">Phone</span> :{' '}
                                {countryCode}
                                {data.phoneNumber}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">Address</span> :{' '}
                                {[
                                    data.doorNo,
                                    data.street,
                                    data.city,
                                    data.zipCode,
                                    data.country,
                                ].join(', ')}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">Gas Expiry</span> :{' '}
                                {data.gasExp || '-'}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">
                                    Building Insurance Expiry
                                </span>{' '}
                                : {data.buildingInsuranceExp || '-'}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">
                                    E certificate Expiry
                                </span>{' '}
                                : {data.eCertificateExp || '-'}
                            </p>
                            <p className="text-gray-500 pt-2">
                                <span className="text-black">EPC Expiry</span> :{' '}
                                {data.epcExp || '-'}
                            </p>
                        </div>
                    ) : (
                        <></>
                    )}
                    <FormBuilder
                        form={form}
                        call={call}
                        buttonClass="self-end ml-auto app-button-fill"
                        layoutClass="gap-1"
                        formBottom={
                            <div
                                className={`flex justify-between gap-2 my-3 ${step === 3 ? 'col-span-2' : ''}`}
                            >
                                <button
                                    className="app-button"
                                    type="button"
                                    onClick={previous}
                                >
                                    Previous
                                </button>
                                <button
                                    className="app-button-fill ml-auto"
                                    data-testid="SUBMIT"
                                    type="submit"
                                >
                                    {step === 5
                                        ? 'Complete Registration'
                                        : 'Next'}
                                </button>
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    );
};
