import { expect, type Page, test } from "@playwright/test";
import path from "node:path";
import { pdfUtilityManager } from "@/utils/files.utils";

const URL = "http://localhost:3000";
const fileName = "sample.pdf";
const expectedTitle = pdfUtilityManager.cleanFileName(fileName);

async function openFile(page: Page) {
  const filePath = path.join(__dirname, "fixtures", fileName);
  await page.locator('input[type="file"]').setInputFiles(filePath);

  // Wait until PDF list becomes visible (file loaded)
  await expect(page.getByTestId("virtuoso-item-list")).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
  await openFile(page);
});

test.describe("opening and side effects", () => {
  test("sets outline toolbar's title properly", async ({ page }) => {
    const outlinePanel = page.locator("#left");
    await expect(
      outlinePanel.locator(`p[title="${expectedTitle}"]`),
    ).toBeVisible();
  });

  test("pdf is shown on front page", async ({ page }) => {
    const backButton = page.locator("#left button");
    await backButton.click();

    const pdfHistoryListContainer = page.getByTestId("previous-file-container");
    const firstItem = pdfHistoryListContainer.locator("div").first();
    await expect(firstItem.locator("h3")).toHaveText(expectedTitle);
  });

  test("opens to last visited page", async ({ page }) => {
    const input = page.getByTestId("page-number");
    const button = page.getByTestId("page-number-button");
    const backButton = page.locator("#left button");

    await test.step("Enter and navigate to page 101", async () => {
      await button.click();
      await input.fill("101");
      await input.press("Enter");
    });

    await test.step("Go back and reload page", async () => {
      await backButton.click();
      await page.reload();
    });

    //Open file again
    await openFile(page);

    await expect(button).toHaveText("101");
  });
});

test.describe("navigation", () => {
  test("can navigate from PDFToolbar", async ({ page }) => {
    const input = page.getByTestId("page-number");
    const button = page.getByTestId("page-number-button");
    const list = page.getByTestId("virtuoso-item-list");

    await test.step("Enter and navigate to page 100", async () => {
      await button.click();
      await input.fill("100");
      await input.press("Enter");
    });

    //PDF page's footer shows the correct page number
    const pageItem = list.getByText("100");
    await expect(pageItem).toBeVisible();

    //remove focus from input
    await pageItem.click();

    await expect(button).toHaveText("100");
  });
});
