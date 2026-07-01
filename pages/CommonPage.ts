import { Locator, Page } from "@playwright/test";

export default class CommonPage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async click(locator: Locator) {
        await locator.click();
    }

    async fill(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async check(locator: Locator) {
        await locator.check();
    }

    async select(locator: Locator, value: string) {
        await locator.selectOption(value);
    }

    async hover(locator: Locator) {
        await locator.hover();
    }

    async scrollIntoView(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
    }

    async getText(locator: Locator) {
        return await locator.textContent();
    }

    async wait(seconds: number) {
        await this.page.waitForTimeout(seconds * 1000);
    }
}