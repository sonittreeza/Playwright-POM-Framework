import { test, expect } from "@playwright/test";
import HomePage from "../pages/HomePage";
import PracticePage from "../pages/PracticePage";
import CommonPage from "../pages/CommonPage";
import data from "../testData/practiceData.json";

let homePage: HomePage;
let practicePage: PracticePage;
let commonPage: CommonPage;

test.beforeAll(async () => {
  console.log("========== Test Execution Started ==========");
});

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  practicePage = new PracticePage(page);
  commonPage = new CommonPage(page);

  await homePage.navigateToHomePage();
});

test.afterEach(async () => {
  console.log("Test Completed");
});

test.afterAll(async () => {
  console.log("========== Test Execution Finished ==========");
});

/*---------------------------------------------------------
  Smoke Test
---------------------------------------------------------*/

test("@smoke Verify Practice Page", async () => {

  await test.step("Verify Page Title", async () => {
    await homePage.verifyTitle();
  });

  await test.step("Verify Heading", async () => {
    await homePage.verifyHeading();
  });

});

/*---------------------------------------------------------
  Regression Test (JSON Data Driven)
---------------------------------------------------------*/

for (const testData of data) {

  test(`@regression Practice Form - ${testData.country}`, async ({ page }) => {

    await test.step("Select Radio Button", async () => {
      await practicePage.selectRadioButton();
      await practicePage.verifyRadioSelected();
    });

    await test.step("Enter Country", async () => {
      await practicePage.enterCountry(testData.country);
    });

    await test.step("Select Dropdown", async () => {
      await practicePage.selectDropdown(testData.dropdown);
    });

    await test.step("Select Checkbox", async () => {
      await practicePage.selectCheckbox();
      await practicePage.verifyCheckbox();
    });

    await test.step("Handle Alert", async () => {

      page.once("dialog", async dialog => {
        console.log(dialog.message());
        await dialog.accept();
      });

      await practicePage.enterAlertName(testData.alertName);
      await practicePage.clickAlert();

    });

    await test.step("Hide and Show Textbox", async () => {
      await practicePage.hideTextbox();
      await practicePage.showTextbox();
    });

    await test.step("Mouse Hover", async () => {
      await practicePage.hoverMouse();
    });

    await test.step("Verify IFrame", async () => {
      await practicePage.verifyIframeVisible();
    });

  });

}

/*---------------------------------------------------------
  Sanity Test
---------------------------------------------------------*/

test("@sanity Window and Tab Validation", async ({ page }) => {

  await test.step("Open New Window", async () => {

  const [newWindow] = await Promise.all([
    page.waitForEvent("popup"),
    practicePage.openNewWindow(),
  ]);

  await newWindow.waitForLoadState("load");

  await expect(newWindow.locator("body")).toBeVisible();

  await newWindow.close();

});

  await test.step("Open New Tab", async () => {

    const [newTab] = await Promise.all([
      page.waitForEvent("popup"),
      practicePage.openNewTab(),
    ]);

    await expect(newTab).toHaveURL(/rahulshettyacademy/);

    await newTab.close();

  });

});