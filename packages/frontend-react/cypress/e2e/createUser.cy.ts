/// <reference types="cypress" />

import { baseURL } from '../fixtures';
import { generateUserDetails } from '../fixtures/users';

const viewportWidth = Cypress.env('viewportWidth') || 1280;
const viewportHeight = Cypress.env('viewportHeight') || 720;

describe('Authentication', () => {
    beforeEach(() => {
        cy.viewport(viewportWidth, viewportHeight);
    });

    it('Create account', () => {
        let OTP: string[] = [];

        // API
        cy.intercept('POST', `/v1/user/request-verification`).as(
            'requestVerification'
        );
        cy.intercept('POST', `/v1/user/create`).as('createAccount');
        cy.intercept('POST', `/v1/user/login`).as('loginAccount');

        cy.visit(`${baseURL}/sign-in`);
        cy.get('[data-testid="email"]').clear().type(Cypress.env('email'));
        cy.get('[data-testid="password"]')
            .clear()
            .type(Cypress.env('password'));
        cy.get('[data-testid="SUBMIT"]').click();

        cy.wait('@loginAccount').then((interception) => {
            if (interception.response?.statusCode === 403) {
                cy.wait('@loginAccount').then((interception) => {
                    expect(interception.response?.statusCode).to.equal(200);
                });
            } else expect(interception.response?.statusCode).to.equal(200);
        });

        cy.visit(`${baseURL}/sign-up`);

        const userDetail = generateUserDetails();

        cy.get('[data-testid="firstName"]').clear().type(userDetail.firstName);
        cy.get('[data-testid="lastName"]').clear().type(userDetail.lastName);
        cy.get('[data-testid="dob"]').clear().type(userDetail.dob);
        cy.get('[data-testid="SUBMIT"]').click();

        cy.get('[data-testid="email"]').clear().type(userDetail.email);
        cy.get('[data-testid="phoneNumber"]')
            .clear()
            .type(userDetail.phoneNumber);
        cy.get('[data-testid="SUBMIT"]').click();

        cy.wait('@requestVerification').then((interception) => {
            if (interception.response?.statusCode === 401) {
                cy.wait('@requestVerification').then((interception) => {
                    cy.log(interception.response?.body?.data?.split(' '));
                    OTP = interception.response?.body?.data?.split(' ');
                    expect(interception.response?.statusCode).to.equal(200);
                });
            } else {
                cy.log(interception.response?.body?.data?.split(' '));
                OTP = interception.response?.body?.data?.split(' ');
                expect(interception.response?.statusCode).to.equal(200);

                cy.get('[data-testid="emailOTP"]').clear().type(OTP[0]);
                cy.get('[data-testid="phoneOTP"]').clear().type(OTP[1]);
                cy.get('[data-testid="SUBMIT"]').click();

                cy.get('[data-testid="findAddress"]')
                    .clear()
                    .type(userDetail.postCode);
                cy.get('[data-testid="findAddress-option"]').first().click();
                cy.get('[data-testid="doorNo"]')
                    .clear()
                    .type(userDetail.doorNo);
                cy.get('[data-testid="SUBMIT"]').click();

                cy.get('[data-testid="gasExp"]')
                    .clear()
                    .type(userDetail.gasExp);
                cy.get('[data-testid="buildingInsuranceExp"]')
                    .clear()
                    .type(userDetail.buildingInsuranceExp);
                cy.get('[data-testid="eCertificateExp"]')
                    .clear()
                    .type(userDetail.eCertificateExp);
                cy.get('[data-testid="epcExp"]')
                    .clear()
                    .type(userDetail.epcExp);
                cy.get('[data-testid="SUBMIT"]').click();

                // Submit customer details
                cy.get('[data-testid="SUBMIT"]').click();
            }
        });
    });
});
