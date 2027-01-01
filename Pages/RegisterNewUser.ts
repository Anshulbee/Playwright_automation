import {Page,Locator,expect} from '@playwright/test'

export class RegisterNewUser {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;
    readonly newUserSignupHeading: Locator;
    readonly errorNewSignup: Locator;

    constructor(page: Page)
    {
        this.page = page;
        const signupForm = page.locator('.signup-form');
        this.nameInput = signupForm.locator('[data-qa="signup-name"]');
        this.emailInput = signupForm.locator('[data-qa="signup-email"]');
        this.signupButton = signupForm.locator('[data-qa="signup-button"]');
        this.newUserSignupHeading = signupForm.getByRole('heading',{name:'New User Signup!'});
        this.errorNewSignup = signupForm.getByText('Email Address already exist!');
    }

    async signup(regName: string, email: string)
    {
        await this.nameInput.fill(regName);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }

    async verifyNewUserSignupIsVisible()
    {
        await expect(this.newUserSignupHeading).toBeVisible();
    }

    async verifyErrorEmailAlreadyExist()
    {
        await expect(this.errorNewSignup).toBeVisible();
    }

}