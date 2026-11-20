import {Page, Locator} from "@playwright/test";

export class SortPrice {
    readonly page: Page;
    readonly prices: Locator;

    constructor(page: Page) {
        this.page = page;
        this.prices = page.locator('.inventory_item_price');
    }

    async sortPricesLowToHigh() {
        const priceContents = await this.prices.allTextContents();
        return priceContents.sort((a: string, b: string) => parseFloat(a.replace('$', '')) - parseFloat(b.replace('$', '')));
    }
}