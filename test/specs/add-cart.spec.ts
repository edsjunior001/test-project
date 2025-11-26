import { Helper } from "../helpers/Helper";

describe("This test ", () => {
  it("Should add to cart", async () => {
    const login = new Helper();
    login.login();
    const btnAddCart = $("#add-to-cart-sauce-labs-backpack");
    await btnAddCart.click();

    const btnCart = $(
      '//span[@data-test="shopping-cart-badge"]/contain(text(), "1")'
    );
    expect(await btnCart.isDisplayed()).toBeTruthy;
  });
});
