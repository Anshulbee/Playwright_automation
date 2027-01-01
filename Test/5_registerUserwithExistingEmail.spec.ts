import { test, expect } from "@playwright/test"
import { HomePage } from "../Pages/HomePage";
//import { LoginPage } from "../pages/LoginPage";
import { RegisterNewUser } from "../Pages/RegisterNewUser";
//import { test , expect} from "../Fixtures/fixture";

let homepage: HomePage ;
let registerUser: RegisterNewUser;


test.beforeEach(async({page}) => {
    homepage = new HomePage(page);
    registerUser = new RegisterNewUser(page);
})

test('Case 5: Register user with existing email.',async({page}) => {
await test.step('1,2. Launch browser and navigate to url', async() => {
        homepage.goto();
    });
    await test.step('3. Validate homepage is visible',async() => {
        await homepage.verifyPageVisible();
        await homepage.clickLoginSignup();
    });
    await test.step('4,5. Click on Signup/login button and verify page is visible',async() => {
        await homepage.clickLoginSignup();
        await registerUser.verifyNewUserSignupIsVisible();
    });
    await test.step('6. Enter name and already registered email address',async() => {
        await registerUser.signup('anshul','anshul.basra83@gmail.com');
    });

    await test.step('7. Click Signup Button', async() => {
        await registerUser.signupButton.click();
    });
    await test.step('8. Verify error Email Address already exist! is visible', async() => {
        await registerUser.verifyErrorEmailAlreadyExist();
    });
});