import { Page, Locator, expect } from "@playwright/test";


export class ContactUs
{
    readonly contactHeading: Locator;
    readonly getintouchHeading: Locator;
    readonly inputName: Locator;
    readonly inputEmail: Locator;
    readonly inputSubject: Locator;
    readonly inputMessage: Locator;
    readonly chooseFileButton: Locator;
    readonly submitButton: Locator;
    readonly submissionMessage : Locator;
    readonly homeButton : Locator;

    constructor(page: Page){
        
        const form = page.locator('.container .form-group');
        //this.contactHeading = form.locator('.col-sm-12').getByText('Contact Us');
        //this.contactHeading = form.getByRole('heading',{name: 'Contact '});
        this.contactHeading = page.getByRole('heading', { name: 'Contact Us' });
        this.getintouchHeading = page.getByRole('heading',{name: 'Get In Touch'});
        this.inputName = form.locator('[data-qa="name"]');
        this.inputEmail = form.locator('[data-qa="email"]');
        this.inputSubject = form.locator('[data-qa="subject"]');
        this.inputMessage = form.locator('[data-qa="message"]');
        this.submitButton = form.locator('[data-qa="submit-button"]');
        this.chooseFileButton = form.locator('[name="upload_file"]');
        this.submissionMessage = page.locator('.contact-form .alert-success');
        this.homeButton = page.locator('#form-section .btn-success');

    }

    async verifyGetinTouchisVisible(){
        await expect(this.contactHeading).toBeVisible();
        await expect(this.getintouchHeading).toBeVisible();
    }

    async inputDetails(name: string, email: string, subject: string, message: string){
        console.log(`Name input: ${name}`);
        await this.inputName.fill(name);
        await this.inputEmail.fill(email);
        await this.inputSubject.fill(subject);
        await this.inputMessage.fill(message);
    }

    async uploadFile(fileName: string = 'sample.txt'){
        await this.chooseFileButton.setInputFiles(`TestData/${fileName}`);
    }

    async clickSubmit(page:Page){
            page.once('dialog', async(dialog) => {
            console.log(`Aler text: ${dialog.message()}`);
            await dialog.accept();
        });
        await this.submitButton.click();
    }
     
    async verifySubmissionMessage(message: string){
        expect(this.submissionMessage).toHaveText(message);
    }

    async clickHome()
    {
        await this.homeButton.click();

    }
}