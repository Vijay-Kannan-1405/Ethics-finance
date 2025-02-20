import { faker } from '@faker-js/faker';

const generateUKPhoneNumber = (): string => {
    const prefix = '07'; // UK mobile numbers start with 07
    const randomDigits = Math.floor(100000000 + Math.random() * 900000000); // Generate 9 random digits
    return prefix + randomDigits.toString(); // Combine prefix with random 9 digits
};

export const generateUserDetails = () => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const dob = faker.date
        .birthdate({ min: 18, max: 65, mode: 'age' })
        .toISOString()
        .split('T')[0]; // Format as YYYY-MM-DD
    const email = faker.internet.email({ firstName, lastName });
    const phoneNumber = generateUKPhoneNumber();

    const postCode = 'mk109fa';
    const doorNo = faker.location.buildingNumber();

    const gasExp = faker.date.future({ years: 5 }).toISOString().split('T')[0];
    const buildingInsuranceExp = faker.date
        .future({ years: 5 })
        .toISOString()
        .split('T')[0];
    const eCertificateExp = faker.date
        .future({ years: 5 })
        .toISOString()
        .split('T')[0];
    const epcExp = faker.date.future({ years: 5 }).toISOString().split('T')[0];

    return {
        firstName,
        lastName,
        dob,
        email,
        phoneNumber,
        postCode,
        doorNo,
        gasExp,
        buildingInsuranceExp,
        eCertificateExp,
        epcExp,
    };
};

export const register = {
    name: 'TestUserFrontendReact',
    email: 'TestUserFrontendReact@mail.com',
    password: 'Dev@123456',
    newPassword: 'Dev@1234567',
};
