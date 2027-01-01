import {test, expect} from '@playwright/test'
import { HomePage } from '../Pages/HomePage';
import {RegisterNewUser} from '../Pages/RegisterNewUser'
import {RegisterAccountInfo} from '../Pages/RegisterAccountInfo';
import { LoginPage } from '../pages/LoginPage';

test('Case1 user can submit login form', async ({ page }) => {
    const name = 'Avyukt';
    const email = 'avyukt@gmail.com';
    const homepage = new HomePage(page);
    const registerNewUser = new RegisterNewUser(page);
    const registerAccountInfo = new RegisterAccountInfo(page);
    const password = 'ab22';
    const title = 'Mr.';
    const dayDOB = '21';
    const monDOB = 'February';
    const yearDOB = '2018';
    const checkNewsletter = 'Y';
    const checkSpecialoffer = 'Y';
    const firstName = 'Avyukt';
    const lastName = 'Basra';
    const company = '';
    const address = 'WZ-223A Vir ngr';
    const address2 = '';
    const country = 'India';
    const state = 'Delhi';
    const zip = '110058';
    const mobile = '1234567';
    const city = 'New Delhi';
    
    await test.step('1,2,3 Launch browser and verify homepage is visible', async() => {
        await homepage.goto();
        await homepage.verifyPageVisible();
    });

    await test.step('4 Click on Login/Signup link', async() =>{
        await homepage.clickLoginSignup();
    })

    await test.step('5 Verify New User Signup! is visible ',async() => {
        await registerNewUser.verifyNewUserSignupIsVisible();
    })
  
    await test.step('6,7 Enter name and email address and click Signup button',async() => {
        await registerNewUser.signup(name,email);
    })
  
    await test.step('8 Verify that ENTER ACCOUNT INFORMATION is visible',async() =>{
        await registerAccountInfo.verifyEnterAccountInfoIsVisible();
    } )

    await test.step('9,10,11,12,13 Fill details Title,Password,DOB and verify name, email is visible that was filled earlier',async() =>{
        await registerAccountInfo.AccountInfoFillForm(name,email,password,title,dayDOB,monDOB,yearDOB
            ,checkNewsletter,checkSpecialoffer,firstName,lastName
            ,company,address,address2,country,state,city,zip,mobile);
    })

    await test.step('14,15 Verify ACCOUNT CREATED! is visible and press continue',async()=>{
        await registerAccountInfo.verifyAccountCreatedVisibleAndContinue();
    })

    await test.step('16 verify that user name is diplayed in banner Logged in as username',async() => {
        await homepage.showUsernameAsLoggedIn(firstName);
    })

    await test.step('17,18 verify that user can delete account and ACCOUNT DELETED is visible', async() => {
        await homepage.clickDeleteAccount();
    })

});
