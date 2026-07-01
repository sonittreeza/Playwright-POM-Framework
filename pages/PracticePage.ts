import { expect, Locator, Page } from "@playwright/test";

export default class PracticePage {

    readonly page: Page;

    readonly radio2: Locator;
    readonly suggestion: Locator;
    readonly dropdown: Locator;
    readonly checkbox2: Locator;
    readonly alertTextbox: Locator;
    readonly alertButton: Locator;
    readonly confirmButton: Locator;
    readonly openWindow: Locator;
    readonly openTab: Locator;
    readonly hideButton: Locator;
    readonly showButton: Locator;
    readonly mouseHover: Locator;
    readonly topOption: Locator;
    readonly iframe: Locator;

    constructor(page: Page) {

        this.page = page;

        this.radio2 = page.locator("input[value='radio2']");
        this.suggestion = page.locator("#autocomplete");
        this.dropdown = page.locator("#dropdown-class-example");
        this.checkbox2 = page.locator("#checkBoxOption2");
        this.alertTextbox = page.locator("#name");
        this.alertButton = page.locator("#alertbtn");
        this.confirmButton = page.locator("#confirmbtn");
        this.openWindow = page.locator("#openwindow");
        this.openTab = page.locator("#opentab");
        this.hideButton = page.locator("#hide-textbox");
        this.showButton = page.locator("#show-textbox");
        this.mouseHover = page.locator("#mousehover");
        this.topOption = page.getByRole("link", { name: "Top" });
        this.iframe = page.locator("#courses-iframe");
    }

    async selectRadioButton() {
        await this.radio2.check();
    }

    async verifyRadioSelected() {
        await expect(this.radio2).toBeChecked();
    }

    async enterCountry(country: string) {
        await this.suggestion.fill(country);
    }

    async selectDropdown(option: string) {
        await this.dropdown.selectOption(option);
    }

    async selectCheckbox() {
        await this.checkbox2.check();
    }

    async verifyCheckbox() {
        await expect(this.checkbox2).toBeChecked();
    }

    async enterAlertName(name: string) {
        await this.alertTextbox.fill(name);
    }

    async clickAlert() {
        await this.alertButton.click();
    }

    async clickConfirm() {
        await this.confirmButton.click();
    }

    async openNewWindow() {
        await this.openWindow.click();
    }

    async openNewTab() {
        await this.openTab.click();
    }

    async hideTextbox() {
        await this.hideButton.click();
    }

    async showTextbox() {
        await this.showButton.click();
    }

    async hoverMouse() {
        await this.mouseHover.hover();
    }

    async clickTop() {
        await this.topOption.click();
    }

    async verifyIframeVisible() {
        await expect(this.iframe).toBeVisible();
    }
}