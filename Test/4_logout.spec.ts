import { HomePage } from "../Pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { test , expect} from "../Fixtures/fixture";

//Using fixture to create new user and log it in steps 1-8 covered.
 test('Case 4: Logout user', async({page , loggedInUser}) => {
    const homepage = new HomePage(page);
    const loginpage = new LoginPage(page);

    const usern = loggedInUser.username;
    console.log(`Username Created: ${usern}`);

    await test.step('9. Click logout button', async() => {
       await homepage.clickLogOut();
    })

    await test.step('10 Validate that user navigated to the login page', async() => {
        await loginpage.verifyLoginPageVisible();
    })
  });
