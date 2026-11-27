import { expect, test } from "@playwright/test";

test("Noor core journey: signup -> create dua -> Adhkar -> Tasbih -> Qibla -> cleanup", async ({
  page,
}) => {
  const uniqueEmail = `e2e-${Date.now()}@noor.test`;
  const password = "NoorTestPassword123!";

  try {
    // 1. Signup
    await page.goto("/signup");
    await page.locator('input[type="text"]').first().fill("E2E Reader");
    await page.locator('input[type="email"]').fill(uniqueEmail);
    const passwordInputs = page.locator('input[type="password"]');
    await passwordInputs.nth(0).fill(password);
    await passwordInputs.nth(1).fill(password);
    await page.locator('button[type="submit"]').click();

    await page.waitForURL("**/dashboard");
    await expect(page).toHaveURL(/\/dashboard/);

    // 2. Navigate to My Duas & add a Dua
    await page.goto("/duas");
    await page.getByRole("button", { name: /নতুন দোয়া|Add New Dua/i }).click();
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    await dialog.locator("input").first().fill("E2E Smoke Test Dua");
    const textareas = dialog.locator("textarea");
    await textareas.nth(0).fill("رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً");
    await textareas.nth(1).fill("রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ");
    await textareas.nth(2).fill("হে আমাদের রব, আমাদেরকে দুনিয়ায় কল্যাণ দান করুন।");
    await dialog.locator('button[type="submit"]').click();

    await expect(
      page.getByRole("heading", { name: "E2E Smoke Test Dua" })
    ).toBeVisible();

    // 3. Open Today's Adhkar and complete first item
    await page.goto("/adhkar");
    await expect(page.locator("h1")).toBeVisible();
    const countBtn = page.getByRole("button", { name: /Count /i }).first();
    await countBtn.click();

    // 4. Open Tasbih and tap counter
    await page.goto("/tasbih");
    const tapArea = page.getByRole("button", { name: /Current count/i });
    await expect(tapArea).toBeVisible();
    await tapArea.click();

    // 5. Open Prayer Times and switch to Qibla Finder tab
    await page.goto("/prayer-times");
    await page
      .getByRole("button", { name: /কিবলা কম্পাস|Qibla Finder/i })
      .click();
    await expect(page.getByText(/Al-Masjid al-Haram, Makkah/i)).toBeVisible();
  } finally {
    await page.request.post("/api/account/delete", { data: {} }).catch(() => null);
  }
});
