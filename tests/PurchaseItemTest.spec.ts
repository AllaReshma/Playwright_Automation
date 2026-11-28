import { test, expect } from '../fixtures/pomFixtures';

test('Add desired product to cart, verify cart items and checkout the product @smoke @regression', async ({ authenticatedPage, addProductsToCart, checkoutItems }) => {
  await addProductsToCart.addDesiredProductToCart('Sauce Labs Backpack');
  await addProductsToCart.verifyCartItems('Sauce Labs Backpack');
  await addProductsToCart.checkoutCartItems();
  await checkoutItems.fillCheckoutDetails();
  await checkoutItems.verifyCheckoutOverviewDetails('SauceCard', 'Free Pony Express Delivery!');
  await checkoutItems.verifyChecoutCmpleteFormDetails('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});
