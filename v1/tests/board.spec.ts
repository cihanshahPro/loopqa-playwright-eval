import { expect, Locator, Page, test } from '@playwright/test';
import { login } from './login.helper';
import testData from '../testData.json';

type BoardCase = {
  project: string;
  card: string;
  column: string;
  tags: string[];
};

const cases = testData as BoardCase[];

/**
 * Finds a board column by its heading text.
 * The app uses generic divs with h2 headings like "To Do (2)".
 * We locate the heading first, then walk up to the column container.
 */
function getColumn(page: Page, columnName: string): Locator {
  return page
    .locator('main div')
    .filter({ has: page.getByRole('heading', { level: 2, name: new RegExp(`^${columnName}\\b`) }) })
    .first();
}

for (const boardCase of cases) {
  test(`${boardCase.project} | ${boardCase.card} | ${boardCase.column}`, async ({ page }) => {
    await login(page);

    // Move to the requested project before checking board state.
    await page.locator('nav').getByRole('button', { name: new RegExp(boardCase.project, 'i') }).click();

    const column = getColumn(page, boardCase.column);
    await expect(column, `Expected column "${boardCase.column}" to be visible`).toBeVisible();

    // Scope card lookup to the target column so placement is part of the assertion.
    const card = column
      .locator(
        [
          `[data-testid="task-card"]:has-text("${boardCase.card}")`,
          `article:has-text("${boardCase.card}")`,
          `[role="article"]:has-text("${boardCase.card}")`,
          `div:has-text("${boardCase.card}")`,
        ].join(', '),
      )
      .first();

    await expect(card, `Expected card "${boardCase.card}" in column "${boardCase.column}"`).toContainText(boardCase.card);

    // Tags are verified against the located card so the JSON data stays the source of truth.
    for (const tag of boardCase.tags) {
      await expect(card, `Expected tag "${tag}" on card "${boardCase.card}"`).toContainText(tag);
    }
  });
}
