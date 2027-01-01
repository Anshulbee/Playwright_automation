import {test as base} from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { UserApiHelper } from '../API_helpers/UserApiHelper';

type AuthFixtures = {
  loggedInUser: { username: string; email: string; password: string };
};

export const test = base.extend<AuthFixtures>({
  loggedInUser: async ({ page, request }, use) => {
    const homepage = new HomePage(page);
    const loginpage = new LoginPage(page);
    const accountApi = new UserApiHelper(request);

    const username = `User_${Date.now()}`;
    const email = `${username.toLowerCase()}@example.com`;
    const password = 'Password123';

    // 1. Setup: Create user via API & log in via UI
    await base.step(`Fixture Setup: Create & login user (${username})`, async () => {
    await accountApi.createAccount({ name: username, email: email, password: password });
    await homepage.goto();
    await homepage.clickLoginSignup();
    await loginpage.login(email, password);
    await homepage.showUsernameAsLoggedIn(username);
    });

    // 2. Hand control to your actual test!
    await use({ username, email, password });

    // 3. Teardown: Automatically runs after the test finishes (even if it fails)
    await base.step(`Fixture Teardown: Delete user (${email})`, async () => {
    await accountApi.deleteAccount(email, password);
    });
  }
});

export { expect } from '@playwright/test';