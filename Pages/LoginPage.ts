import {Page, Locator, expect } from '@playwright/test'

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loginErrorMsg: Locator;
    readonly loginHeader: Locator;
    readonly signupHeader: Locator;

    constructor(page: Page){
        this.page = page;
        const login_form = page.locator('.login-form');
        this.emailInput = login_form.getByRole('textbox', {name: 'email'});
        this.passwordInput = login_form.getByRole('textbox', {name: 'password'});
        this.loginButton = page.locator('button[data-qa="login-button"]');
        this.loginErrorMsg = page.locator('.login-form p');
        this.loginHeader = login_form.getByRole('heading',{name: 'Login to your account'});
        this.signupHeader = page.locator('.signup-form').getByRole('heading',{name: 'New User Signup!'});

    }

    async login(email: string, password: string){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButtonPress();
    }

    async verifyLoginPageVisible(){
        await expect(this.loginHeader).toBeVisible();
        await expect(this.signupHeader).toBeVisible();
    }
    
    async loginIncorrect(){
        await this.emailInput.fill('incorr@gmail');
        await this.passwordInput.fill('incorr');
    }

    async loginButtonPress(){
        await this.loginButton.click(); 
    }

    async verifyLoginError(expectedMessage: string) {
    await expect(this.loginErrorMsg).toBeVisible();
    await expect(this.loginErrorMsg,expectedMessage).toBeVisible();
    };
};