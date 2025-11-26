describe("This test ", () => {
  it("should display an error message when ligging in with an invalid credential", async () => {
    browser.url(" https://www.saucedemo.com/");

    const fldLogin = $("#user-name");
    await fldLogin.setValue("standard_user");

    const fldPassword = $("#password");
    await fldPassword.setValue("invalid");

    const btnLogin = $("#login-button");
    await btnLogin.click();

    const errorMessage = $(
      "//button[contains(text(), 'Epic sadface: Username and password do not match any user in this service')]"
    );
    expect(await errorMessage.isDisplayed()).toBeTruthy;
  });
});
