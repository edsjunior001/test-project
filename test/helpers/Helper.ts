export class Helper {
  async login() {
    browser.url("https://www.saucedemo.com/");
    const username = $("#user-name");
    await username.setValue("standard_user");

    const password = $("#password");
    await password.setValue("secret_sauce");

    const btnLogin = $("#login-button");
    await btnLogin.click();

    const lblSwagLab = $('//div[@class="app_logo"]');

    expect(await lblSwagLab.isDisplayed()).toBeTruthy;
  }
}
