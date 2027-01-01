import { Page,Locator,expect } from '@playwright/test';
import { CartItem } from '../Types/CartItem';
import { convertProcessSignalToExitCode } from 'node:util';

export class Checkout{
    readonly page : Page;
    readonly delAddress_Name : Locator;
    readonly delAddress1 : Locator;
    readonly delAddress2 : Locator;
    readonly delAddress3 : Locator;
    readonly delAddress_City : Locator;
    //readonly delAddress_State : Locator;
    //readonly delAddress_PostCode : Locator;
    readonly delAddress_Country : Locator;
    readonly delAddress_Phone : Locator;
    readonly textArea : Locator;
    readonly placeOrderButton : Locator;


    constructor(page: Page){
            this.page = page;
            const addressbox = page.locator('#address_delivery');
            this.delAddress_Name = addressbox.locator('li.address_firstname ');
            this.delAddress1 = addressbox.locator('li.address_address1 ').nth(0);
            this.delAddress2 = addressbox.locator('li.address_address1 ').nth(1);
            this.delAddress3 = addressbox.locator('li.address_address1 ').nth(2);
            this.delAddress_City = addressbox.locator('li.address_city ');
            this.delAddress_Country = addressbox.locator('li.address_country_name ');
            this.delAddress_Phone = addressbox.locator('li.address_phone ');
            this.textArea = page.locator('.form-control');
            this.placeOrderButton = page.locator('a[href="/payment"]');
    }   

    async verifyAddressDetails(title:string,firstname:string,lastname:string,add1:string,add2:string,country:string,
                                state:string,city:string,zip:string,phone:string)
    {
            expect(this.delAddress_Name).toHaveText(`${title} ${firstname} ${lastname}`);
            //expect(this.delAddress1).toHaveText(`${add1}`);
            expect(this.delAddress1).toHaveText(country);  // validate country in address1
            expect(this.delAddress2).toHaveText(add1);
            expect(this.delAddress3).toHaveText(add2);
            expect(this.delAddress_City).toHaveText(`${city} ${state} ${zip}`);
            expect(this.delAddress_Country).toHaveText(country);
            expect(this.delAddress_Phone).toHaveText(phone);

    }

    async verifyCartItems(cartItems:CartItem[]){
            const tableBody = this.page.locator('.cart_info .table tbody');
            let totalamtItem: number;
            let totalamtCart: number=0;
            for (const item of cartItems){
                const currRow = tableBody.locator(`#product-${item.id}`);
                await expect(currRow.locator('.cart_description h4 a')).toHaveText(item.name);
                await expect(currRow.locator('.cart_price p')).toHaveText(`Rs. ${item.unitPrice}`);
                await expect(currRow.locator('.cart_quantity button')).toHaveText(`${item.quantity}`);

                totalamtItem = item.unitPrice*item.quantity;
                totalamtCart += totalamtItem;
                
                console.log(totalamtItem,totalamtCart);

                expect(currRow.locator('.cart_total p')).toHaveText(`Rs. ${totalamtItem}`);
            }
            expect(tableBody.locator('.cart_total_price').last()).toHaveText(`Rs. ${totalamtCart}`); 

    }
}