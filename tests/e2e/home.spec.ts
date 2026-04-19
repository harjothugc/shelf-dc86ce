import { expect, test } from "@playwright/test";

test("renders the homepage scaffold content", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);

  await expect(
    page.getByRole("heading", { level: 1, name: "Shelf" }),
  ).toBeVisible({ timeout: 20_000 });

  await expect(page.getByText("A dark-themed personal reading list to add, search, filter, and manage books locally.")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("shipped by moonshift")).toBeVisible({ timeout: 20_000 });

  await expect(page.getByText("the idea")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("Build a dark-themed personal reading list web app called Shelf. Include a header with the app name, an "Add book" input row (title, author, status: reading/done/queued), a filterable grid of book cards with status pills, a simple search box, and a per-card "Delete" action. Persist everything to localStorage. Use Next.js App Router + Tailwind. No backend, no auth.")).toBeVisible({ timeout: 20_000 });

  await expect(page.getByText("what ships next")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("auth + database wired via Better Auth + Drizzle")).toBeVisible({
    timeout: 20_000,
  });
  await expect(page.getByText("api routes extend from app/api/")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("owned repo, owned URL, owned launch")).toBeVisible({
    timeout: 20_000,
  });

  const moonshiftLink = page.getByRole("link", { name: "Moonshift on OpenCode" });
  await expect(moonshiftLink).toBeVisible({ timeout: 20_000 });
  await expect(moonshiftLink).toHaveAttribute(
    "href",
    "https://github.com/HarjjotSinghh/moonshift-opencode",
  );
});

test("shows a not found page for an invalid route", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page).toHaveURL(/this-route-does-not-exist/);

  await expect(page.getByText(/404|This page could not be found\./i).first()).toBeVisible({
    timeout: 20_000,
  });
});