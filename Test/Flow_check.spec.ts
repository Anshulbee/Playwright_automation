import { test, expect } from '@playwright/test';

const productList = [
            {id: 2, name: 'Men Tshirt', expectedPrice: '400'},
        {id:5, name: 'Winter Top', expectedPrice: '600'},
        {id:30, name: 'Premium Polo T-Shirts', expectedPrice: '1500'}];

test('Flow check', async ({ page }) => {
    await test.step('Navigate to GitHub URL', async ()  => {
    await page.goto('https://automationexercise.com/',{waitUntil: 'domcontentloaded'});
    await expect(page).toHaveTitle('Automation Exercise');
    });
    await test.step('Login' , async () => {
        await page.getByText('Signup / Login').click();
        const login_form = page.locator('.login-form');
        const login= login_form.getByRole('textbox', {name: 'email'});
        await login.click();
        await login.fill('anshul.basra83@gmail.com');
        
        const password= login_form.getByRole('textbox', {name: 'password'});
        await password.click();
        await password.fill('Avyukt@12345');

        await login_form.locator('.btn-default').click();

    });

    await test.step('Adding multiple Items in your Cart', async ()  => {
        
        const totalProds = productList.length;
        console.log('Size::',totalProds);

        for(const [index, product] of productList.entries())
        {
                const prodLoc = page.locator('.features_items .product-image-wrapper')
                        .filter({ hasText: product.name });
                await prodLoc.locator('.productinfo .add-to-cart').scrollIntoViewIfNeeded();
                await prodLoc.locator('.productinfo .add-to-cart').click();
                await expect(page.getByText('Your product has been added to cart.')).toBeVisible();
                
                if(index<=totalProds-2){
                    await page.locator('.modal-footer .close-modal').click();
                }
                console.log('Index::',index);    
        }
    });
    
    await test.step('Click on view Cart', async () => {
        await page.getByText('View Cart').click();
    });
    
    await test.step('Validate the items and total', async () => {
        const cartRows = page.locator('#cart_info_table tbody tr');
        console.log('Rows:: ',await cartRows.count());
        await expect(cartRows).toHaveCount(productList.length);
        let totalActual = 0;
        for(const product of productList)
        {
        //const productRow1 = await page.locator('#product-2');
        console.log('log::',`#product-${product.id}`);
        const productRow = await page.locator(`#product-${product.id}`);
        
        const itemName1 = await productRow.locator('.cart_description h4 a').innerText();
        const itemPrice1 = await Number((await productRow.locator('.cart_price').innerText()).replace('Rs. ','').trim());
        const itemQty1 = await productRow.locator('.cart_quantity').innerText();
        const itemTotal1 = await Number((await productRow.locator('.cart_total').innerText()).replace('Rs. ','').trim());

        console.log('Item name: ',itemName1);
        console.log('Item price: ',itemPrice1);
        console.log('Item qty: ',itemQty1);
        console.log('Item total: ',itemTotal1);

        await expect(itemName1).toEqual(product.name);
        await expect(itemPrice1).toEqual(Number(product.expectedPrice));
        totalActual += itemTotal1;
        }
        console.log('Total actual:: ',totalActual);
        await test.step('Proceed to checkout', async () => {
        await page.getByText('Proceed To Checkout').click();

        const pagecartTotal = Number((await page.locator('.cart_info tr td .cart_total_price').last().innerText()).replace('Rs. ','').trim());
        await expect(totalActual).toEqual(pagecartTotal)
    });
        
    });
});
