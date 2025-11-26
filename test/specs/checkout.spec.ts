import {Helper} from  "../helpers/Helper";

describe("This test ", () => {
  it("Should validate the checkout", async () => {
    const login = new Helper()
    login.login()
    const linkOnsie = $(
      '//div[@data-test="inventory-item-name"]/contains(text(), "Sauce Labs Onesie")'
    );
    await linkOnsie.scrollIntoView(true);
    await linkOnsie.click();
    const btnAddCart = $("#add-to-cart");
    btnAddCart.click();
    const btnCart = $('//a[@data-test="shopping-cart-link"]');
    await btnCart.click();
    const btnCheckout = $("#checkout");
    btnCheckout.click();

    const fldFirstName = $("#first-name");
    const fldLasttName = $("#last-name");
    const fldZip = $("#postal-code");
    const btncontinue = $("#continue");
    const lblPaymentInfo = $(
      '//div[@data-test="payment-info-label"]/contains(text(), "Payment Information:")'
    );

    const btnFinish = $("#finish");
    const lblComplete = $(
      '//span[@data-test="title"]contains(text(), "Checkout: Complete!")'
    );
    await fldFirstName.setValue("Test");
    await fldLasttName.setValue("Mctestengton");
    await fldZip.setValue("33902000");
    await btncontinue.click();

    expect(await lblPaymentInfo.isDisplayed()).toBeTruthy;

    await btnFinish.click();
    expect(await lblComplete.isDisplayed()).toBeTruthy;
  });
});
