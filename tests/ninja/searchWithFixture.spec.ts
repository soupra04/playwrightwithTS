import { test } from "../../fixture/myfixture";
import { searchPage } from "../../pages/searchPageInNinja";

test.beforeEach(async ({ loggedInSearchPage: _loggedInSearchPage }) => {
  // fixture already logged in — nothing else needed here
});

test('search with iphone', async ({ page }) => {
  const srchPage = new searchPage(page);
  await srchPage.searchProduct("iphone");
});
