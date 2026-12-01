import { test, expect } from "@playwright/test";

test("mixtape description keeps its line breaks", async ({ page }) => {
  await page.goto("/mixtapes/dyson-hope-deep-forest-bass-embers");

  const description = page.getByText("The darker side of psychedelic bass music.");
  const lines = (await description.innerText()).split("\n");

  expect(lines.slice(0, 4)).toEqual([
    "The darker side of psychedelic bass music.",
    "",
    "Wolf'd - Corrupted",
    "G-Space & Vide - Shattered",
  ]);
});
