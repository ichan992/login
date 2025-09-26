import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/loginPage'


test.describe('Login Page E2E Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page)
        await loginPage.goto();
    })

    test("Valid Login Test", async ({ page }) => {

        const validUsername = process.env.USER_CREDENTIALS!;
        const validPassword = process.env.PASSWORD!;

        const loginPage = new LoginPage(page);
        await loginPage.login(validUsername, validPassword);

        await expect(page).toHaveURL(/.*\/secure/);
        await expect(page.getByText("You logged into a secure area!")).toBeVisible();

    });
    test('test logout ', async ({ page }) => {
        const validUsername = process.env.USER_CREDENTIALS!;
        const validPassword = process.env.PASSWORD!;

        const loginPage = new LoginPage(page);
        await loginPage.login(validUsername, validPassword);
        await loginPage.logoutButton.click()
        await expect(page).toHaveURL(/.*\/login/);
        await expect(page.getByText("You logged out of the secure area!")).toBeVisible();

    })
    test('login persist', async ({ page }) => {
        const loginPage = new LoginPage (page)
        
        const validUsername = process.env.USER_CREDENTIALS!;
        const validPassword = process.env.PASSWORD!;

        await loginPage.login(validUsername, validPassword);

        //refresh screen
        await page.reload()
        await expect(loginPage.logoutButton).toBeVisible()

    })
    test.describe('invalid credentials', () => {
        test('invalid username', async ({ page }) => {
            const loginPage = new LoginPage(page);
            const validPassword = process.env.PASSWORD!;
            await loginPage.login('641614614', validPassword);

            // Expect still on login page
            await expect(page).toHaveURL(/.*\/login/);
            await expect(page.getByText("Your username is invalid!")).toBeVisible();
        });

         test('username is empty', async ({ page }) => {
            const validUsername = process.env.USER_CREDENTIALS!;
             const validPassword = process.env.PASSWORD!;
            const loginPage = new LoginPage(page);
            await loginPage.login('', validPassword);

            await expect(page).toHaveURL(/.*\/login/);
            await expect(page.getByText("Your username is invalid!")).toBeVisible(); // adjust message
        });

        test('password is empty', async ({ page }) => {
            const validUsername = process.env.USER_CREDENTIALS!;
            const loginPage = new LoginPage(page);
            await loginPage.login(validUsername, '');

            await expect(page).toHaveURL(/.*\/login/);
            await expect(page.getByText("Your password is invalid!")).toBeVisible(); // adjust message
        });

        test('fields are empty', async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.login('', '');

            await expect(page).toHaveURL(/.*\/login/);
            await expect(page.getByText("Your username is invalid!")).toBeVisible(); // adjust message
        });
    });


})