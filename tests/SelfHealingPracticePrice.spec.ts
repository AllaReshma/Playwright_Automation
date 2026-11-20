import { test, expect } from '../fixtures/pomFixtures';

test('Self-healing practice - incorrect price', async ({ authenticatedPage, addProductsToCart }) => {
  const productName = 'Sauce Labs Backpack';
  const itemLocator = authenticatedPage.locator('.cart_item').filter({ hasText: productName });

  // 1. Add product to cart
  await addProductsToCart.addDesiredProductToCart(productName);
  
  // 2. Verify product is in cart
  await addProductsToCart.verifyCartItems(productName);
  
  // 3. Read actual price
  // The price is usually in '.inventory_item_price' within the .cart_item
  const priceLocator = itemLocator.locator('.inventory_item_price');
  const actualPrice = await priceLocator.textContent();
  console.log(`Actual Price: ${actualPrice}`);
  
  // 4. Verify correct price
  await expect(priceLocator).toHaveText('$29.99');
});