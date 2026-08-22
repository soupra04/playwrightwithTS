import { test } from "../../fixture/myfixture";
import { expect } from "@playwright/test";  
import { searchPage } from "../../pages/searchPageInNinja";

test.beforeEach(async () => {
  // fixture already logged in — nothing else needed here
});

test('search with iphone', async ({ page }) => {
  const srchPage = new searchPage(page);
  await srchPage.gotoHoMePage();
  await srchPage.searchProduct("iphone");
});