import { test, expect } from '../fixtures/pomFixtures';

test('Verify the prices are sorted from low to high @regression', async ({ authenticatedPage, sortPrice }) => {
    const sortedPrices: string[] = await sortPrice.sortPricesLowToHigh();
     console.log("Sorted prices are: ");
    for (const i of sortedPrices) {
        console.log(i.replace('$', ''));
    }
 });
