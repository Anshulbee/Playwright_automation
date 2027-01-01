import { test } from '@playwright/test'
import { HomePage } from '../Pages/HomePage'
import { ContactUs } from '../Pages/ContactUs';

let homepage: HomePage;
let contactus: ContactUs;


test.beforeEach(async({page}) => {
    homepage = new HomePage(page);
    contactus = new ContactUs(page);
    
})
test('Case 6: Contact Us form',async({page}) => {
    const name = 'anshul';
    const email = 'abc@example.com';
    const subject = 'query on xyz';
    const message = 'shdhhsdhjfhdh';

    await test.step('1,2. Launch browser and navigate to url', async() => {
        await homepage.goto();
    })
    await test.step('3. Verify homepage is visible', async() => {
        await homepage.verifyPageVisible();
    })
    await test.step('4. Click on contact us', async() => {
        await homepage.contactUsLink.click();
    })
    await test.step('5. Verify get in touch is visible', async() => {
        //console.log('Current URL:', page.url());
        //await page.pause(); // Opens Playwright Inspector to test locators live
        await contactus.verifyGetinTouchisVisible();
    })
    await test.step('6. Enter name, email, subject, message', async()=> {
        await contactus.inputDetails(name,email,subject,message);
    })
    await test.step('7. Upload file', async() => {
        await contactus.uploadFile();
    }) 
    await test.step('8,9. Click Submit button and press on OK in the dialog box', async() => {
        await contactus.clickSubmit(page);
    })
    await test.step('10. Verify to get the success message and it is visible', async() => {
        await contactus.verifySubmissionMessage('Success! Your details have been submitted successfully.');
    })
    await test.step('11. Click on Home button and verify that landed to the home page successfully.', async() => {
        await contactus.clickHome();
        await homepage.verifyPageVisible();
    })
})