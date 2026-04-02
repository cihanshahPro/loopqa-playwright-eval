import { expect, Locator, Page, test } from '@playwright/test';
import { login } from './login.helper';
import input from '../testInput.json';

type UniversalTestCase = {
  card: string;
  column: string;
  tags: string[];
};

type UniversalInput = {
  projectName: string;
  testCases: UniversalTestCase[];
};

const suiteInput = input as UniversalInput;

/**
 * Columns are plain div containers with h2 headings like "To Do (2)".
 * We match on the heading prefix so the locator works with dynamic card counts.
 */
function getColumn(page: Page, columnName: string): Locator {
  return page
    .locator('main div')
    .filter({
      has: page.getByRole('heading', {
        level: 2,
        name: new RegExp(`^${columnName}\\b`, 'i'),
      }),
    })
    .first();
}

/**
 * Card lookup stays scoped to the located column so we verify placement as well
 * as card existence.
 */
function getCard(column: Locator, cardTitle: string): Locator {
  return column
    .locator(
      [
        `[data-testid="task-card"]:has-text("${cardTitle}")`,
        `article:has-text("${cardTitle}")`,
        `[role="article"]:has-text("${cardTitle}")`,
        `div:has-text("${cardTitle}")`,
      ].join(', '),
    )
    .first();
}

test.describe(`Universal board verification | ${suiteInput.projectName}`, () => {
  for (const testCase of suiteInput.testCases) {
    test(`${suiteInput.projectName} | ${testCase.card} | ${testCase.column}`, async ({ page }) => {
      await login(page);

      // Project navigation is button-based inside the app nav, not ARIA tabs.
      await page
        .locator('nav')
        .getByRole('button', { name: new RegExp(suiteInput.projectName, 'i') })
        .click();

      const column = getColumn(page, testCase.column);
      await expect(column, `Expected column "${testCase.column}" to be visible`).toBeVisible();

      const card = getCard(column, testCase.card);
      await expect(card, `Expected card "${testCase.card}" in column "${testCase.column}"`).toContainText(testCase.card);

      for (const tag of testCase.tags) {
        await expect(card, `Expected tag "${tag}" on card "${testCase.card}"`).toContainText(tag);
      }
    });
  }
});
