import { expect, test } from "@playwright/test";
import path from "path";
import * as fs from "node:fs";
import { pdfUtilityManager } from "@/utils/files.utils";

const URL = "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
});

function getFixtureFile(filename: string, type: string) {
  const filePath = path.join(__dirname, "fixtures", filename);
  const buffer = fs.readFileSync(filePath);

  return {
    path: filePath, // used for setInputFiles
    file: new File([buffer], filename, { type }), // metadata access
  };
}

test.describe("can open a local pdf file", () => {
  test("open a pdf file", async ({ page }) => {
    const fixtureFile = getFixtureFile("sample.pdf", "application/pdf");

    // directly find <input type="file">
    const fileInput = page.locator('input[type="file"]');

    // set input files (Playwright will upload from path)
    await fileInput.setInputFiles(fixtureFile.path);

    // wait until loading finishes
    await expect(page.getByText("Loading your page...")).toHaveCount(0);

    // validate outline appears
    const leftDiv = page.locator("#left");
    const expectedTitle = pdfUtilityManager.cleanFileName(
      fixtureFile.file.name,
    );

    await expect(leftDiv.locator(`p[title="${expectedTitle}"]`)).toBeVisible();
  });
});
