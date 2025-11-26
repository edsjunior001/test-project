import { Helper } from "../helpers/Helper";

describe("This test ", () => {
  it("should login", async () => {
    const helper = new Helper();
    helper.login();

    browser.pause(3000);
  });
});
