import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
import { UserApiHelper } from '../API_helpers/UserApiHelper';

let homepage: HomePage;
let loginpage: LoginPage;

test.beforeEach(async({page}) => {
  homepage = new HomePage(page);
  loginpage = new LoginPage(page);
})

test('Case 2 Login User with correct email and password', async ({ page, request }) => {
  const accountApi = new UserApiHelper(request);
  const username = `User_${Date.now()}`;
  const email = `${username.toLowerCase()}@example.com`;
  const password = 'Password123';
  
  await test.step('1,2 Launch browser and navigate to the url', async () => {
      await homepage.goto();
  });

  await test.step('3 Verify that homepage is visible', async () => {
      await homepage.verifyPageVisible();
  });

  await test.step('4,5 Click on Signup/Login Button', async () => {
      await homepage.clickLoginSignup();
  });

  // Step 1: API Setup (Wrapped in backticks so ${username} and ${email} evaluate)
  await test.step(`Setup: Create fresh user (${username} / ${email})`, async () => {
      await accountApi.createAccount({
      name: username,
      email: email,
      password: password,
    });
  });
  // Step 2: Login
  await test.step('6,7 Enter correct username password', async() => {
    await loginpage.login(email,password);
  })

  await test.step('8, Verify that Logged in as username is visible', async() => {
    await homepage.showUsernameAsLoggedIn(username);
    })

  await test.step('9,10 Click Delete account button and verify Account deleted visible', async() => {
    await homepage.clickDeleteAccount();
  })


});


test('Case 3: Login user with incorrect email and password', async({ page, request }) =>{
    
    await test.step('1,2 Launch browser and navigate to url',async() => {
      await homepage.goto();
    })
    
    await test.step('3 Verify homepage is visible successfully', async() => {
      await homepage.verifyPageVisible();
    })
    
    await test.step('4,5 Click on Signup/Login button and verify login to your account is visible', async() => {
      await homepage.clickLoginSignup();
    })
    
    await test.step('6 Enter in-correct email address and password', async() => {
      await loginpage.loginIncorrect();
    })
    
    await test.step('7 Click login button',async() => {
      await loginpage.loginButtonPress();
    })

    await test.step('8 Verify error message is visible', async() => {
      await loginpage.verifyLoginError('Your email or password is incorrect!');
    })

  });

