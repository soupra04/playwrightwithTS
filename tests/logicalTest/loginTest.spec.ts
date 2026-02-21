import { test, expect } from "@playwright/test";
import { login } from "../helper/login";
import { allure } from "allure-playwright";
test.describe("E commerce test case", () => {
    let consoleErrors: string[] = [];

    test.beforeEach(async ({ page }) => {

        consoleErrors = [];
        page.on("console", msg => {
            console.log("error"+ msg.type(), msg.text());
            if (msg.type() === "error") {
                consoleErrors.push(msg.text());
            }
        })
        await login(page);

    });

    test.afterEach(async ({}, testInfo) => {
        if (consoleErrors.length > 0) {

         await testInfo.attach("Browser Console Errors", {
            body: consoleErrors.join("\n"),
            contentType: "text/plain",
        });
    }
    });



    test("search product", async ({ page }) => {

        await page.evaluate(() => {
            console.error("THIS IS A TEST CONSOLE ERROR");
        });

        await page.waitForTimeout(200);

        await test.step('enter product in the search field', async () => {

            const srchplc = page.getByRole('textbox', { name: 'Search' });
            await srchplc.pressSequentially("e", { delay: 500 });

        })

        await test.step('click on search button', async () => {

            const srchbtn = page.locator(`.input-group-btn`);

            await srchbtn.click();

        })

        await test.step('verify the search product count', async () => {

            const filterResult = page.locator("//div[@class='caption']/h4");
            const filterResultCount = await filterResult.count();
            console.log(filterResultCount + " this is the count of the results that are filtered out")
            const filterResultText = await filterResult.allTextContents();
            console.log(filterResultText);

            for (let i = 0; i < filterResultCount; i++) {
                const desireText = await filterResult.nth(i).textContent();
                if (desireText?.trim() == 'iPhone') {
                    console.log("Items found");
                    break;

                }
            }
            expect(filterResultCount).toBe(6);

        })


    });

    test('sum of the available laptops', async ({ page }) => {


        await test.step('click on the show all laptop button', async () => {

            const laptopli = page.locator("//li[@class='dropdown']/a[normalize-space(text())='Laptops & Notebooks']");
            await laptopli.click();
            const showalloption = page.getByRole('link', { name: 'Show AllLaptops & Notebooks' });
            await showalloption.click();
            await expect(page.getByRole('heading', { name: 'Laptops & Notebooks' })).toBeVisible();

        })

        await test.step('verify the search result', async () => {

            const taxtext = await page.locator(".price-tax").allTextContents();

            let sum: number = 0;

            for (let i = 0; i < taxtext.length; i++) {

                const amounts = Number(taxtext[i]?.replace(/[^\d.]/g, ''));
                console.log(amounts);
                sum += amounts;
            }
            console.log("sum of the amount all lapptop is" + sum)
            expect(sum).toBe(4600);
        })

    })



});


