import { expect, Locator, Page } from "@playwright/test";
import { BASE_URL, PAGE_TITLE } from "../constants/constants";

export default class HomePage {

    readonly page: Page;
    readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.locator("h1");
    }

    async navigateToHomePage() {
        await this.page.goto(BASE_URL);
    }

    async verifyTitle() {
        await expect(this.page).toHaveTitle(PAGE_TITLE);
    }

    async verifyHeading() {
        await expect(this.heading).toContainText("Practice Page");
    }
}