import { test, expect } from '../fixtures/pomFixtures';

test('Self-healing practice - controlled timing failure', async ({ authenticatedPage }) => {
  // Use a valid locator for an inventory item
  const inventoryItem = authenticatedPage.locator('.inventory_item').first();
  
  // Force an extremely short timeout of 0ms to trigger a timing failure
  // 0ms ensures it fails immediately without waiting.
  await expect(inventoryItem).toBeVisible({ timeout: 0 });
});