import {expect, Locator, Page} from '@playwright/test';
import { CartItem } from '../Types/CartItem';

export class Cart{
    readonly page: Page;
    readonly cartRows: Locator;
    readonly proceedButton: Locator;
    readonly registerLoginLink: Locator;

    constructor (page: Page){
        this.page = page;
        this.cartRows = page.locator('#cart_info_table tbody tr');
        //this.itemDescriptionLink = page.locator('#cart_info_table')
        this.proceedButton = page.locator('.check_out');
        this.registerLoginLink = page.locator('.text-center').getByRole('link',{name:'Register / Login'});
        
    }

    async verifyCartRows(expectedCount:CartItem[]) {

        //Verify total number of Items in a Cart
        const actualCount = await this.cartRows.count();
        console.log(`Row count actual:: ${actualCount}`);
        console.log(`Row count expected:: ${expectedCount.length}`);

        await expect(this.cartRows).toHaveCount(expectedCount.length);

        //Verify each product row
        for (const item of expectedCount) {

            const currRow = this.page.locator('#cart_info_table tbody').locator(`#product-${item.id}`);
            //verify item names
            console.log(`${item.name}`);
            await expect(currRow.locator('.cart_description h4')).toHaveText(item.name);

            //verify item prices
            await expect(currRow.locator('.cart_price p')).toHaveText(`Rs. ${item.unitPrice}`);

            //verify item quantities
            await expect(currRow.locator('.cart_quantity')).toHaveText(`${item.quantity}`);

            //verify item totals
            const expectedItemTotal = item.quantity*item.unitPrice;
            await expect(currRow.locator('.cart_total p')).toHaveText(`Rs. ${expectedItemTotal}`);
        }
    }


    


}