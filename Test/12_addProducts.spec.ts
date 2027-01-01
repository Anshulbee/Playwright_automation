import {test } from '@playwright/test'
import { HomePage } from '../Pages/HomePage'
import { Products } from '../Pages/Products';
import { Cart } from '../Pages/Cart';
import { CartItem } from '../Types/CartItem';

let homepage: HomePage;
let products: Products;
let cart: Cart;

test.beforeEach(async({page}) => {
    homepage = new HomePage(page);
    products = new Products(page);
    cart = new Cart(page);
});

test ('Case12: Add Products in Cart',async({page}) => {

    const expectedItems: CartItem[] = [
        {id: 1, name: 'Blue Top', unitPrice: 500, quantity:1},
        {id: 2, name: 'Men Tshirt', unitPrice: 400, quantity:2}
    ];
    await test.step('1,2. Launch Browser',async() => {
        await homepage.goto();
    })

    await test.step('3. Verify homepage is visible',async() => {
        await homepage.verifyPageVisible();
    })

    await test.step('4. Click Products link',async() => {
        await homepage.productsLink.click();
    })

    await test.step('5-8. Hover to the first product and click Add to Cart', async() => {
        /*
        await products.addProducts(expectedItems[0].id,expectedItems[0].name, false);
        await products.addProducts(expectedItems[1].id,expectedItems[1].name, false);
        await products.addProducts(expectedItems[1].id,expectedItems[1].name, true); */
        await products.addItems(expectedItems);
    })

    await test.step('9,10. Verify both products are added to the cart, their prices, quantity, total price', async() => {
        await cart.verifyCartRows(expectedItems);
    })
})

