import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AddProductsToCart } from '../pages/AddProductsToCart';
import { CheckoutItems } from '../pages/CheckoutItems';
import { SortPrice } from '../pages/SortPrice';

type POMFixtures = {
    loginPage: LoginPage;
    addProductsToCart: AddProductsToCart;
    checkoutItems: CheckoutItems;
    sortPrice: SortPrice;
    authenticatedPage: any;
};

export const test = base.extend<POMFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    addProductsToCart: async ({ page }, use) => {
        await use(new AddProductsToCart(page));
    },
    checkoutItems: async ({ page }, use) => {
        await use(new CheckoutItems(page));
    },
    sortPrice: async ({ page }, use) => {
        await use(new SortPrice(page));
    },
    authenticatedPage: async ({ page }, use) => {
        await page.goto('/inventory.html');
        // Simple verification that we are on inventory page
        await page.waitForLoadState('domcontentloaded');
        await use(page);
    },
});

export { expect } from '@playwright/test';
