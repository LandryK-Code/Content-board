import { test, expect } from "@playwright/test";

// Test 1: Create a new card in the Idea column
test("create a new card in the Idea column", async ({ page }) => {
  await page.goto("/");

  // Wait for the board to load
  await expect(page.getByText("Content Board")).toBeVisible();

  // Click the "+" button on the Idea column
  await page.getByRole("button", { name: "Add card to Idea" }).click();

  // Modal should open — fill in the title
  const titleInput = page.getByPlaceholder("Card title...");
  await expect(titleInput).toBeVisible();
  await titleInput.fill("Summer Campaign Reel");

  // Set platform to YouTube
  await page.getByLabel("Platform").selectOption("youtube");

  // Set format to Short Video
  await page.getByLabel("Format").selectOption("short_video");

  // Set priority to High
  await page.getByLabel("Priority").selectOption("high");

  // Click Create
  await page.getByRole("button", { name: "Create" }).click();

  // Modal should close and the card should appear in the Idea column
  await expect(titleInput).not.toBeVisible();
  await expect(page.getByText("Summer Campaign Reel")).toBeVisible();

  // Verify the priority badge and platform emoji are rendered on the card
  await expect(page.getByText("High").first()).toBeVisible();
  await expect(page.getByTitle("YouTube").first()).toBeVisible();
});

// Test 2: Filter cards by search and then clear the filter
test("search filters cards and clear resets the board", async ({ page }) => {
  await page.goto("/");

  // Wait for the board to load
  await expect(page.getByText("Content Board")).toBeVisible();

  // Create two cards so we have something to filter
  async function addCard(title: string, stage: string) {
    await page.getByRole("button", { name: `Add card to ${stage}` }).click();
    await page.getByPlaceholder("Card title...").fill(title);
    await page.getByRole("button", { name: "Create" }).click();
    await expect(page.getByPlaceholder("Card title...")).not.toBeVisible();
  }

  await addCard("Morning Routine Video", "Idea");
  await addCard("Product Review Post", "Idea");

  // Both cards are visible
  await expect(page.getByText("Morning Routine Video")).toBeVisible();
  await expect(page.getByText("Product Review Post")).toBeVisible();

  // Type in the search box
  const searchInput = page.getByPlaceholder("Search cards...");
  await searchInput.fill("Morning");

  // Only the matching card should be visible
  await expect(page.getByText("Morning Routine Video")).toBeVisible();
  await expect(page.getByText("Product Review Post")).not.toBeVisible();

  // Click "Clear ×" to reset filters
  await page.getByRole("button", { name: "Clear ×" }).click();

  // Both cards are visible again
  await expect(page.getByText("Morning Routine Video")).toBeVisible();
  await expect(page.getByText("Product Review Post")).toBeVisible();
});
