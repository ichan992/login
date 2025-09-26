import { Locator, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator
    readonly passwordInput: Locator
    readonly submitButton: Locator
    readonly logoutButton : Locator
    constructor(page: Page) {
        this.page = page
        this.usernameInput = page.locator("input[id='username']")
        this.passwordInput = page.locator("input[id='password']")
        this.submitButton = page.locator("button[type='submit']")
        this.logoutButton = page.locator("a[href='/logout']")
    }
    async goto() {
        await this.page.goto('https://practice.expandtesting.com/login');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.submitButton.click()
    }
}