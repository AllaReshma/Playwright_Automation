import {Page, Locator, expect} from '@playwright/test'
import {Product} from '../types/Product';

 export class CheckoutItems {
    private readonly page: Page;
    private readonly overviewCartItems: Locator;
    private readonly cartItemsInCheckoutPage: Locator;
    private readonly checkoutPageHeading: Locator;
    private readonly firstNameInputField: Locator;
    private readonly lastNameInputField: Locator;
    private readonly postalCodeInputField: Locator;
    private readonly continueButton: Locator;
    private readonly paymentInformation: Locator;
    private readonly shippingInformation: Locator
    //private readonly itemTotal: Locator;
    //private readonly tax: Locator;
    private readonly totalPrice: Locator;
    private readonly finishButton: Locator;
    private readonly checkoutCompleteHeading: Locator;
    private readonly checkoutCompleteMessage: Locator;
    private readonly generatePDFOrderButton: Locator;

    constructor(page : Page){
        this.page = page;
        this.overviewCartItems = page.locator('.inventory_item_name');
        this.cartItemsInCheckoutPage = page.locator('.cart_item');
        this.checkoutPageHeading = page.locator('.title');
        this.firstNameInputField = page.getByPlaceholder('First Name');
        this.lastNameInputField = page.getByPlaceholder('Last Name');
        this.postalCodeInputField = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.locator('#continue');
        this.paymentInformation = page.locator('.summary_value_label').nth(0);
        this.shippingInformation = page.locator('.summary_value_label').nth(1);
        this.totalPrice = page.locator('.summary_subtotal_label');
        this.finishButton = page.getByRole("button",{name:'Finish'});
        this.checkoutCompleteHeading = page.getByRole("heading", { name: 'Thank you for your order!'});
        this.checkoutCompleteMessage = page.locator('.complete-text'); //Your order has been dispatched, and will arrive just as fast as the pony can get there!
        this.generatePDFOrderButton = page.getByRole("button",{name:'Generate PDF Order'});

    }

    async fillCheckoutDetails() { 
        await expect(this.checkoutPageHeading).toHaveText('Checkout: Your Information');
        await this.firstNameInputField.fill('Reshma');
        await this.lastNameInputField.fill('Alla');
        await this.postalCodeInputField.fill('503512');
        await this.continueButton.click();
    }

    async verifyCheckoutOverviewDetailsForSingleItem(product: string, expectedSubTotal: number, paymentinfo: string, shippinginfo: string) {
        //verify total items in checkout overview page
        await expect(this.overviewCartItems).toHaveCount(1);
        
        //verify cart items in checkout overview page
            await expect(this.overviewCartItems.filter({hasText: product})).toHaveText(product);
            await expect(this.cartItemsInCheckoutPage.filter({hasText: product}).locator('.inventory_item_price')).toHaveText(`$${expectedSubTotal.toFixed(2)}`);

        //verify payment information
        await expect(this.paymentInformation).toContainText(paymentinfo);

        //verify shipping information
        await expect(this.shippingInformation).toHaveText(shippinginfo);

        //verify total price
        await expect(this.totalPrice).toHaveText(`Item total: $${expectedSubTotal.toFixed(2)}`);
        await this.finishButton.click();
    }

    async verifyCheckoutOverviewDetailsForMultipleProducts(products: Product[], expectedSubTotal: number, paymentinfo: string, shippinginfo: string) {
        //verify total items in checkout overview page
        await expect(this.overviewCartItems).toHaveCount(products.length);
        
        //verify cart items in checkout overview page
        for(const product of products) {
            await expect(this.overviewCartItems.filter({hasText: product.name})).toHaveText(product.name);
            await expect(this.cartItemsInCheckoutPage.filter({hasText: product.name}).locator('.inventory_item_price')).toHaveText(`$${product.price.toFixed(2)}`);
        }

        //verify payment information
        await expect(this.paymentInformation).toContainText(paymentinfo);

        //verify shipping information
        await expect(this.shippingInformation).toHaveText(shippinginfo);

        //verify total price
        await expect(this.totalPrice).toHaveText(`Item total: $${expectedSubTotal.toFixed(2)}`);
        await this.finishButton.click();
    }
    
    async verifyChecoutCmpleteFormDetails(checkoutCompleteOrderMsg: string) {
    await expect(this.checkoutCompleteHeading).toHaveText('Thank you for your order!');
    await expect(this.checkoutCompleteMessage).toHaveText(checkoutCompleteOrderMsg);
    await expect(this.generatePDFOrderButton).toBeVisible();
    }
 }
