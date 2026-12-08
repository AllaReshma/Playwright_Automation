import { test, expect } from '../fixtures/pomFixtures';

test('Add desired product to cart, verify cart items and checkout the product @smoke @regression', async ({ authenticatedPage, addProductsToCart, checkoutItems }, testInfo) => {
  await addProductsToCart.addDesiredProductToCart('Sauce Labs Backpack');
  await addProductsToCart.verifyCartItems('Sauce Labs Backpack');
  await addProductsToCart.checkoutCartItems();
  await checkoutItems.fillCheckoutDetails();
  await checkoutItems.verifyCheckoutOverviewDetailsForSingleItem('Sauce Labs Backpack', 29.99, 'SauceCard', 'Free Pony Express Delivery!');
  await checkoutItems.verifyChecoutCmpleteFormDetails('Your order has been dispatched, and will arrive just as fast as the pony can get there!');

  // Attach execution details to the Allure report
  await testInfo.attach('Purchase Test Summary', {
    body: Buffer.from(
      JSON.stringify({
        testName: testInfo.title,
        product: 'Sauce Labs Backpack',
        browser: testInfo.project.name,
        status: 'Completed',
        environment: process.env.JENKINS_URL
          ? 'Jenkins'
          : process.env.GITHUB_ACTIONS === 'true'
            ? 'GitHub Actions'
            : 'Local',
      }, null, 2)
    ),
    contentType: 'application/json',
  });
});


