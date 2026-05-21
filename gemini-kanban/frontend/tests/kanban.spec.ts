import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should display the board with dummy data', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'GeminiKanban' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Backlog/ })).toBeVisible();
  await expect(page.getByText('Design UI')).toBeVisible();
});

test('should add a new card', async ({ page }) => {
  await page.getByRole('button', { name: 'Add card' }).first().click();
  await page.getByPlaceholder('Card title...').fill('New Test Card');
  await page.getByPlaceholder('Details...').fill('Test details');
  await page.getByRole('button', { name: 'Add Card', exact: true }).click();
  
  await expect(page.getByText('New Test Card')).toBeVisible();
});

test('should rename a column', async ({ page }) => {
  const columnHeader = page.getByRole('heading', { name: /Backlog/ });
  await columnHeader.click();
  const input = page.locator('input').first();
  await input.fill('New Column Name');
  await input.press('Enter');
  
  await expect(page.getByRole('heading', { name: /New Column Name/ })).toBeVisible();
});

test('should delete a card', async ({ page }) => {
  const deleteBtn = page.getByTestId('delete-card-card-1');
  await deleteBtn.click();
  
  await expect(page.getByText('Design UI')).not.toBeVisible();
});
