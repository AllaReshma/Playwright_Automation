import { test, expect } from '../fixtures/pomFixtures';
import productData from '../data/products.json';


for(const testCase of productData.testCases) {
test(`${testCase.testName} @smoke @regression`, async ({ authenticatedPage, addProductsToCart, checkoutItems }, testInfo) => {
const productsToAdd = testCase.products;
    const subTotal = testCase.expectedSubtotal;
    await addProductsToCart.addMultipleProductsToCart(productsToAdd);
    await addProductsToCart.verifyMultipleCartItemsSelected(productsToAdd);
    await addProductsToCart.checkoutCartItems();
    await checkoutItems.fillCheckoutDetails();
    await checkoutItems.verifyCheckoutOverviewDetailsForMultipleProducts(productsToAdd, subTotal, 'SauceCard', 'Free Pony Express Delivery!');
    await checkoutItems.verifyChecoutCmpleteFormDetails('Your order has been dispatched, and will arrive just as fast as the pony can get there!');

// Attach execution details to Allure
        await testInfo.attach('Multi-Product Purchase Summary', {
            body: Buffer.from(JSON.stringify({
                testName: testCase.testName,
                products: testCase.products,
                expectedSubtotal: testCase.expectedSubtotal,
                browser: testInfo.project.name,
                status: 'Completed',
                environment: process.env.JENKINS_URL
                    ? 'Jenkins'
                    : process.env.GITHUB_ACTIONS === 'true'
                        ? 'GitHub Actions'
                        : 'Local'
            }, null, 2)),
            contentType: 'application/json'
        });
    });
}
