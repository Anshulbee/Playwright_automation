import {expect, Page, Locator} from '@playwright/test'
import { CartItem } from '../Types/CartItem';
import { link } from 'node:fs';
import { url } from 'node:inspector';

export class Products{
    readonly page: Page;
    readonly continueShoppingButton: Locator;
    readonly goToCartButton: Locator;
    readonly productInfoVP: Locator;
    readonly productQtyVP: Locator;
    readonly addToCartVP: Locator;


    constructor(page: Page){
        this.page = page;
        this.continueShoppingButton = page.locator('.modal-footer .btn-block');
        this.goToCartButton = page.locator('.modal-body ').getByRole('link',{name: 'View Cart'});
        //this.viewProductLink = this.page.locator('.col-sm-4 .choose li a').getByRole('link',{name:`/product_details/1`});
        this.productInfoVP = this.page.locator('.product-information');
        this.productQtyVP = this.productInfoVP.locator('span input[id="quantity"]');
        this.addToCartVP = this.productInfoVP.locator('.add-to-cart');
        
        
    }

    async addItems(expectedItems:CartItem[]){
            //Add items - Loop for items and then for qty in each item
            let gotocart:boolean=false;
            //for (const items of expectedItems){
            for (let i=0; i<expectedItems.length; i++){  //loop for items in the argument 
                for (let qty=1; qty<=expectedItems[i].quantity; qty++){ //loop for quantity of each item
                    if (i==expectedItems.length-1 && qty==expectedItems[i].quantity)  
                    {    
                        gotocart=true;
                    }
                    console.log(`value of i,j: ${i} ${qty} ${gotocart}`);
                    await this.addProducts(expectedItems[i].id,gotocart);
                }
            }
        }

    async addProducts(id: number, goToCart: boolean = false){
        const AddtoCartButton = this.page.locator(`.features_items .productinfo a[data-product-id="${id}"]`);
        await AddtoCartButton.scrollIntoViewIfNeeded();
        await AddtoCartButton.click();
        if (goToCart){
                await this.goToCartButton.click();
        }
        else{
                await this.continueShoppingButton.click();
        }
    }

    async clickViewProduct(expectedItem: CartItem[]){
            const viewProductLink = this.page.locator(`a[href="/product_details/${expectedItem[0].id}"]`);
            await viewProductLink.scrollIntoViewIfNeeded();
            await viewProductLink.click();
        }
    async verifyProductDetail(expectedItem: CartItem[]){
            expect(this.page).toHaveURL(`https://automationexercise.com/product_details/${expectedItem[0].id}`);
            expect(this.productInfoVP).toBeVisible();
    }
    //async updateQty(qty:number){
    //    await this.productQtyVP.fill(`${qty}`);
    //}
    async updateQty(expectedItem: CartItem[])
    {
        await this.productQtyVP.fill(`${expectedItem[0].quantity}`);
    }
    async addtoCart()
    {
        await this.addToCartVP.click();
    }

}
