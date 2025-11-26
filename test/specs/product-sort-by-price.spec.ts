import { Helper } from "../helpers/Helper";

describe("This test ", () => {
  it("Sorts products by price", async () => {
    const helper = new Helper();
     helper.login();

    const sort = $("");
    await sort.click();

    const optLowHigh = $("");
    await optLowHigh.waitForExist({ timeout: 2000 });
    await optLowHigh.click();

    const txtLowPrice = $('//div[data-test="inventory-item-price"]');
    expect(await txtLowPrice.isDisplayed()).toBeTruthy;
  });
});
