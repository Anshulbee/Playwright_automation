import { Page, Locator, expect } from "@playwright/test";
export class HomePage{
    readonly page: Page;
    readonly headerTitle: Locator;
    readonly homeLink: Locator;
    readonly signupLoginLink: Locator;
    readonly loginHeader: Locator;
    readonly signupHeader: Locator;
    readonly deleteAcctLink: Locator;
    readonly acctDeletedTitle: Locator;
    readonly usernameLoggedBanner: Locator;
    readonly logoutLink: Locator;
    readonly contactUsLink: Locator;
    readonly productsLink: Locator;
    readonly cartLink: Locator;
    

    constructor (page: Page){
        this.page = page;
        const shopMenu = this.page.locator('.container .shop-menu ');
        this.headerTitle = page.locator('.features_items');
        this.homeLink = page.getByRole('link',{name: 'Home'});
        this.signupLoginLink = shopMenu.getByRole('link',{name: 'Signup / Login'});
        this.deleteAcctLink = shopMenu.getByRole('link',{name: ' Delete Account'});
        this.acctDeletedTitle = this.page.getByRole('heading',{name: 'Account Deleted!'});
        this.usernameLoggedBanner = this.page.locator('a').filter({hasText: 'Logged in as'});
        this.loginHeader = this.page.locator('.login-form').getByRole('heading',{name: 'Login to your account'});
        this.signupHeader = this.page.locator('.signup-form').getByRole('heading',{name: 'New User Signup!'});
        this.logoutLink = shopMenu.getByRole('link',{name: ' Logout'});
        this.contactUsLink = shopMenu.getByRole('link',{name: ' Contact us'});
        this.productsLink = shopMenu.getByRole('link',{name: ' Products'});
        this.cartLink = shopMenu.getByRole('link',{name:' Cart'});
    }

    async goto()
    {
        await this.page.goto('https://automationexercise.com', { waitUntil: 'domcontentloaded' })
    }

    async verifyPageVisible()
    {
        await expect(this.page).toHaveURL(/automationexercise\.com/);
        await expect(this.homeLink).toBeVisible();
        await expect(this.headerTitle).toBeVisible();
    }

    async clickLoginSignup()
    {
        await this.signupLoginLink.click();
        await expect(this.loginHeader).toBeVisible();
        await expect(this.signupHeader).toBeVisible();

    }

    async clickDeleteAccount()
    {
        await this.deleteAcctLink.click();
        await expect(this.acctDeletedTitle,'Account Deleted!').toBeVisible();
    }

    async showUsernameAsLoggedIn(username: string)
    {
       await expect(this.usernameLoggedBanner).toHaveText(`Logged in as ${username}`);
    }

    async clickLogOut() {
        await this.logoutLink.click();
    }
}