import { Page,Locator,expect } from "@playwright/test";

export class RegisterAccountInfo{
    readonly page: Page;
    readonly accoutInfoHeading: Locator;
    readonly nameTitleG1: Locator;
    readonly nameTitleG2: Locator;
    readonly name: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly dobDate: Locator;
    readonly dobMonth: Locator;
    readonly dobYear: Locator;
    readonly checkNewsletter: Locator;
    readonly checkSpecialoffer: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly address: Locator;
    readonly address2: Locator;
    readonly country: Locator;
    readonly state: Locator;
    readonly city: Locator;
    readonly zipcode: Locator;
    readonly mobileNum: Locator;
    readonly createAcctButton: Locator;
    readonly accoutCreated: Locator;
    readonly continueButton: Locator;
    
    constructor(page: Page)
    {
            this.page = page;
            this.accoutInfoHeading  = page.getByRole('heading',{name: 'Enter Account Information'});
            this.nameTitleG1        = page.locator('#id_gender1');
            this.nameTitleG2        = page.locator('#id_gender2');
            this.name               = page.locator('[data-qa="name"]');
            this.email              = page.locator('[data-qa="email"]');
            this.password           = page.locator('#password');
            this.dobDate            = page.locator('#days');
            this.dobMonth           = page.locator('#months');
            this.dobYear            = page.locator('#years');
            this.checkNewsletter    = page.locator('#newsletter');
            this.checkSpecialoffer  = page.locator('#optin');
            this.firstName          = page.locator('#first_name');
            this.lastName           = page.locator('#last_name');
            this.company            = page.locator('#company');
            this.address            = page.locator('#address1');
            this.address2           = page.locator('#address2');
            this.country            = page.locator('#company');
            this.state              = page.locator('#state');
            this.city               = page.locator('#city');
            this.zipcode            = page.locator('#zipcode');
            this.state              = page.locator('#state');
            this.mobileNum          = page.locator('#mobile_number');
            this.createAcctButton   = page.locator('[data-qa="create-account"]');
            this.accoutCreated      = page.locator('[data-qa="account-created"]');
            this.continueButton     = page.locator('[data-qa="continue-button"]');

    }

    async verifyEnterAccountInfoIsVisible() {
            expect(this.accoutInfoHeading,'Enter Account Information').toBeVisible();
    }

    async AccountInfoFillForm(name: string, email: string, password: string, title: string, dobDate: string
        ,dobMonth: string,dobYear: string,checkNewsletter: string, checkSpecialoffer: string, firstName: string
        ,lastName: string, company: string, address: string, address2: string, country: string, state: string
        ,city: string, zipcode: string, mobileNum: string){
            if(title='Mr.'){
                await this.nameTitleG1.check();
            }
            else{
                await this.nameTitleG2.check();
            }
            expect(this.name,name).toBeVisible;
            expect(this.email,email).toBeVisible;
            await this.password.fill(password);
            await this.dobDate.selectOption(dobDate);
            await this.dobMonth.selectOption(dobMonth);
            await this.dobYear.selectOption(dobYear);
            if (checkNewsletter='Y'){
                await this.checkNewsletter.check();
            }
            if (checkSpecialoffer='Y'){
                await this.checkSpecialoffer.check();
            }
            await this.firstName.fill(firstName);
            await this.lastName.fill(lastName);
            await this.company.fill(company);
            await this.address.fill(address);
            await this.address2.fill(address2);
            await this.state.fill(state);
            await this.country.fill(country);
            await this.city.fill(city);
            await this.zipcode.fill(zipcode);
            await this.mobileNum.fill(mobileNum);
            await this.createAcctButton.click();
    }

    async verifyAccountCreatedVisibleAndContinue(){
        expect(this.accoutCreated,'ACCOUNT CREATED!').toBeVisible();
        await this.continueButton.click();
    }
}