import {Page, Locator, expect} from '@playwright/test'
 export class CheckoutItems {
    private readonly page: Page;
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
        this.checkoutPageHeading = page.locator('.title');
        this.firstNameInputField = page.getByPlaceholder('First Name');
        this.lastNameInputField = page.getByPlaceholder('Last Name');
        this.postalCodeInputField = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.locator('#continue');
        this.paymentInformation = page.locator('.summary_value_label').nth(0);
        this.shippingInformation = page.locator('.summary_value_label').nth(1);
        this.totalPrice = page.locator('.summary_total_label');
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

    async verifyCheckoutOverviewDetails(paymentinfo: string, shippinginfo: string) {
        await expect(this.paymentInformation).toContainText(paymentinfo);
        await expect(this.shippingInformation).toHaveText(shippinginfo);
        await expect(this.totalPrice).toBeVisible();
        await this.finishButton.click();
    }
    
    async verifyChecoutCmpleteFormDetails(checkoutCompleteOrderMsg: string) {
    await expect(this.checkoutCompleteHeading).toHaveText('Thank you for your order!');
    await expect(this.checkoutCompleteMessage).toHaveText(checkoutCompleteOrderMsg);
    await expect(this.generatePDFOrderButton).toBeVisible();
    }
 }