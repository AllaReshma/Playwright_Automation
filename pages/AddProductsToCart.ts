import { Page, Locator, expect } from '@playwright/test';

export class AddProductsToCart {
    private readonly page: Page;
    private readonly productLocator: Locator;
    private readonly cartButton: Locator;
    private readonly cartItems: Locator;
    private readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productLocator= page.locator('.inventory_item');
        this.cartButton = page.locator('.shopping_cart_link');
        this.checkoutButton = page.getByRole("button", { name: 'checkout' });
        this.cartItems = page.locator('.cart_item_label');

    }

    async addDesiredProductToCart(productName: string) {
        const addToCartButton = this.productLocator.filter({ hasText: productName }).getByText('Add to cart', { exact: true });
        await addToCartButton.click();  
    }

    async verifyCartItems(productName: string) {
        await this.cartButton.click();
        expect(this.cartItems.filter({ hasText: productName })).toBeVisible();
    }

    async checkoutCartItems() {
        await this.checkoutButton.click();
    }

    async removeProductFromCart(productName: string) {
        const removeButton = this.page.locator('.cart_item').filter({ hasText: productName }).getByRole('button', { name: 'Remove' });
        await removeButton.click();
    }

}