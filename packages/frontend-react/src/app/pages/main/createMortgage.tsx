import { useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

//
import {
    IAddress,
    type IPlace,
    findPlaces,
    getPlaceDetail,
} from 'services/repository/address';
import { createMortgage } from 'services/repository/management';
import { generateKey } from 'services/repository/utils';
import { FlowStepper } from 'src/app/components/flowStepper';
import { IFormField } from 'src/app/components/form/form.types';
import { FormBuilder } from 'src/app/components/form/main';
import { UserContext } from 'src/providers/context';

//
const mortgageTypes = [
    {
        icon: '/icons/svg/app/home.svg',
        title: 'Residential',
        key: 'residential',
        subTitle:
            'For your primary residence. Standard mortgage terms with competitive rates for homeowners.',
    },
    {
        icon: '/icons/svg/app/building.svg',
        title: 'Buy to Let',
        key: 'investment',
        subTitle:
            'For investment properties. Specialized terms for rental property investors.',
    },
    {
        icon: '/icons/svg/app/commercial.svg',
        title: 'Commercial',
        key: 'commercial',
        subTitle:
            'For commercial properties. Flexible terms for business premises and commercial real estate.',
    },
    {
        icon: '/icons/svg/app/bank.svg',
        title: 'Business Loan',
        key: 'business',
        subTitle:
            'For business financing. Tailored solutions for business growth and expansion.',
    },
];
export default () => {
    const user = useContext(UserContext);
    const [mortgageType, setMortgageType] = useState(mortgageTypes[0].key);
    const [data, setData] = useState<Record<string, string>>({});
    const [step, setStep] = useState(0);
    const [inputText, setInputText] = useState('');
    const [places, setPlaces] = useState<IPlace[]>([]);
    const [placeId, setPlaceId] = useState('');
    const [localAddress, setLocalAddress] =
        useState<Omit<IAddress, 'addressId'>>();
    const { state } = useLocation();
    const navigate = useNavigate();

    const form = useMemo(
        () =>
            (
                ({
                    1: {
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
                        ...(['residential', 'investment'].includes(mortgageType)
                            ? {
                                  propertyType: {
                                      label: 'Property Type',
                                      placeHolder: 'Select property type',
                                      type: 'select',
                                      options: [
                                          { id: 'detached', label: 'Detached' },
                                          {
                                              id: 'semi-detached',
                                              label: 'Semi-Detached',
                                          },
                                          { id: 'terraced', label: 'Terraced' },
                                          {
                                              id: 'flat',
                                              label: 'Flat/Apartment',
                                          },
                                          { id: 'bungalow', label: 'Bungalow' },
                                          {
                                              id: 'commercial',
                                              label: 'Commercial',
                                          },
                                      ],
                                      value: data?.propertyType || '',
                                      required: true,
                                      requiredLabel:
                                          'Please select property type',
                                  },
                                  bedRooms: {
                                      label: 'Number of Bedrooms',
                                      placeHolder: 'Select number of bedrooms',
                                      type: 'select',
                                      options: [
                                          { id: '1', label: '1 Bedroom' },
                                          { id: '2', label: '2 Bedrooms' },
                                          { id: '3', label: '3 Bedrooms' },
                                          { id: '4', label: '4 Bedrooms' },
                                          { id: '5', label: '5 Bedrooms' },
                                          { id: '6', label: '6 Bedrooms' },
                                      ],
                                      value: data?.bedRooms || '',
                                      required: true,
                                      requiredLabel:
                                          'Please select number of bedrooms',
                                  },
                                  propertyValue: {
                                      label: 'Property Value',
                                      type: 'number',
                                      value: data?.propertyValue || '',
                                      required: true,
                                      requiredLabel:
                                          'Please enter property value',
                                      startIcon: (
                                          <p className="ml-4">
                                              {user?.currency}
                                          </p>
                                      ),
                                  },
                              }
                            : mortgageType === 'commercial'
                              ? {
                                    commercialType: {
                                        label: 'Type of commercial',
                                        placeHolder: 'Select commercial type',
                                        type: 'select',
                                        options: [
                                            { id: 'shop', label: 'Shop' },
                                            { id: 'office', label: 'Office' },
                                            {
                                                id: 'restaurant',
                                                label: 'Restaurant',
                                            },
                                            { id: 'unit', label: 'Unit' },
                                        ],
                                        value: data?.commercialType || '',
                                        required: true,
                                        requiredLabel:
                                            'Please select commercial type',
                                    },
                                    propertyValue: {
                                        label: 'Property Value',
                                        type: 'number',
                                        value: data?.propertyValue || '',
                                        required: true,
                                        requiredLabel:
                                            'Please enter property value',
                                        startIcon: (
                                            <p className="ml-4">
                                                {user?.currency}
                                            </p>
                                        ),
                                    },
                                }
                              : {}),
                    },
                    2: {
                        amount: {
                            label: 'Mortgage Amount',
                            type: 'number',
                            value: data?.amount || '',
                            required: true,
                            requiredLabel: 'Please enter mortgage amount',
                            startIcon: <p className="ml-4">{user?.currency}</p>,
                        },
                        interest: {
                            label: 'Interest Rate',
                            type: 'number',
                            value: data?.interest || '',
                            required: true,
                            requiredLabel: 'Please enter interest rate',
                            endIcon: <p className="mr-4">%</p>,
                        },
                        provider: {
                            label: 'Mortgage Provider',
                            placeHolder: 'Select mortgage provider',
                            type: 'select',
                            options: [
                                { id: 'HSBC', label: 'HSBC' },
                                { id: 'Barclays', label: 'Barclays' },
                                { id: 'Lloyds', label: 'Lloyds' },
                                { id: 'NatWest', label: 'NatWest' },
                                { id: 'Santander', label: 'Santander' },
                            ],
                            value: data?.provider || '',
                            required: true,
                            requiredLabel: 'Please select mortgage provider',
                        },
                        years: {
                            label: 'Term (Years)',
                            type: 'select',
                            options: [
                                { id: '5', label: '5' },
                                { id: '10', label: '10' },
                                { id: '15', label: '15' },
                                { id: '20', label: '20' },
                                { id: '25', label: '25' },
                                { id: '30', label: '30' },
                                { id: '35', label: '35' },
                            ],
                            value: data?.year || '',
                            required: true,
                            requiredLabel: 'Please enter term',
                        },
                        months: {
                            label: 'Months',
                            type: 'select',
                            options: new Array(13)
                                .fill(undefined)
                                .map((_, index) => ({
                                    id: index.toString(),
                                    label: index.toString(),
                                })),
                            value: data?.months || '',
                            required: true,
                            requiredLabel: 'Please select month',
                        },
                        renewalDate: {
                            label: 'Product Renewal Date',
                            type: 'date',
                            value: data?.renewalDate || '',
                            required: true,
                            requiredLabel: 'Please select renewal date',
                            min: new Date().toISOString().slice(0, 10),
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

    const call = async (payload: ILargeRecord) => {
        setData((prev) => ({ ...payload, ...prev }));
        if (step === 3) {
            const result = await createMortgage({
                type: mortgageType,
                propertyType: data.propertyType,
                commercialType: data.commercialType,
                bedRooms: data.bedRooms,
                propertyValue: data.propertyValue,
                amount: data.amount,
                interest: data.interest,
                provider: data.provider,
                years: data.years,
                months: data.months,
                renewalDate: data.renewalDate,
                doorNo: data.doorNo,
                street: data.street,
                city: data.city,
                state: data.state,
                zipCode: data.zipCode,
                country: data.country,
                clientId: state?.userId,
                latitude: data.latitude,
                longitude: data.longitude,
            });
            if (!result?.error) navigate(-1);
            return !result?.error;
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

    return (
        <div className="flex flex-col gap-5 items-center justify-center h-full w-full">
            <FlowStepper
                step={step}
                steps={[
                    { label: 'Type', icon: '/icons/svg/app/home.svg' },
                    {
                        label: 'Property',
                        icon: '/icons/svg/app/location.svg',
                    },
                    {
                        label: 'Mortgage',
                        icon: '/icons/svg/app/bank.svg',
                    },
                    {
                        label: 'Review',
                        icon: '/icons/svg/app/note.svg',
                    },
                ]}
            />
            <div className="w-full flex flex-col gap-2 app-container">
                <p className="text-xl font-bold">
                    {
                        {
                            0: 'Select Mortgage Type',
                            1: 'Property Details',
                            2: 'Mortgage Details',
                            3: 'Review Your Application',
                        }[step]
                    }
                </p>
                <p className="text-gray-500 text-sm mb-5">
                    {
                        {
                            0: 'Choose the type of mortgage that best suits your needs',
                            1: 'Enter the details of the property you wish to mortgage',
                            2: 'Configure your mortgage terms and conditions',
                            3: 'Please review all details before submitting',
                        }[step]
                    }
                </p>
                {step === 0 ? (
                    <div className="grid grid-cols-2 gap-5">
                        {mortgageTypes.map((type) => (
                            <div
                                key={`mortgage-${generateKey()}`}
                                className={`app-container border-2 flex flex-col md:flex-row items-center gap-3 !p-4 !py-8 hover:bg-blue-50 cursor-pointer ${type.key === mortgageType ? 'border-primary-500' : ''}`}
                                onClick={() => setMortgageType(type.key)}
                            >
                                <div className="bg-gray-200 rounded-full w-12 h-12 flex justify-center items-center">
                                    <img src={type.icon} className="w-6 h-6" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="text-lg font-bold">
                                        {type.title}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {type.subTitle}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <></>
                )}
                {step === 3 ? (
                    <div className="flex flex-col gap-2 text-sm">
                        <p className="text-lg mt-3 mb-2">Mortgage Type</p>
                        <p className="text-gray-500 capitalize">
                            {mortgageType}
                        </p>
                        <p className="text-lg mt-3 mb-2">Property Details</p>
                        <p className="text-gray-500">
                            Address : {[data?.doorNo, data?.street].join(', ')}
                        </p>
                        <p className="text-gray-500">City : {data?.city}</p>
                        <p className="text-gray-500">
                            Country : {data?.country}
                        </p>
                        <p className="text-gray-500">
                            Post Code : {data?.zipCode}
                        </p>
                        <p className="text-gray-500">
                            Property Value : {data?.propertyValue}
                        </p>
                        <p className="text-lg mt-3 mb-2">Mortgage Details</p>
                        <p className="text-gray-500">
                            Mortgage Amount : {data?.amount}
                        </p>
                        <p className="text-gray-500">
                            Interest Rate : {data?.interest} %
                        </p>
                        <p className="text-gray-500">
                            Term : {data?.year} Years {data?.months} months
                        </p>
                        <p className="text-gray-500">
                            Renewal Date : {data?.renewalDate}
                        </p>
                    </div>
                ) : (
                    <></>
                )}
                <FormBuilder
                    form={form}
                    call={call}
                    buttonClass="self-end ml-auto app-button-fill"
                    layoutClass="gap-1 grid grid-cols-2"
                    formBottom={
                        <div className="flex justify-between gap-2 my-3 col-span-2">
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
                                {step === 3 ? 'Create Mortgage' : 'Next'}
                            </button>
                        </div>
                    }
                />
            </div>
        </div>
    );
};
