import { test, expect } from '../fixtures/pomFixtures';

test('Self-healing practice - incorrect locator', async ({ authenticatedPage, addProductsToCart }) => {
  const productName = 'Sauce Labs Backpack';
  // Corrected locator for the cart item
  const itemLocator = authenticatedPage.locator('.cart_item').filter({ hasText: productName });

  // 1. Add product to cart
  await addProductsToCart.addDesiredProductToCart(productName);
  
  // 2. Verify product is in cart
  await addProductsToCart.verifyCartItems(productName);
  
  // Verify it exists in cart before removal
  await expect(itemLocator).toHaveCount(1);
  
  // 3. Remove product from cart
  await addProductsToCart.removeProductFromCart(productName);
  
  // 4. Verify product is removed using toHaveCount(0)
  await expect(itemLocator).toHaveCount(0);
});