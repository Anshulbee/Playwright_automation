import {test} from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { Products } from '../Pages/Products';
import { Cart } from '../Pages/Cart';
import { CartItem } from '../Types/CartItem';

let homepage:HomePage;
let product:Products
let cart:Cart;
let item:CartItem[];

test.beforeEach(async({page}) => {
    homepage = new HomePage(page);
    product = new Products(page);
    cart = new Cart(page);
    item = [{id:3,name:"Sleeveless Dress",unitPrice:1000,quantity:4}];
})
test('Case 13. Verify Product Quantity in Cart',async() =>
{
    await test.step('1,2 Open browser and Navigate to url',async() => {
        await homepage.goto();
    })
    await test.step('3 Verify homepage is visible',async()=> {
        await homepage.verifyPageVisible();
    })
    await test.step('4 Click View Product for any product on homepage',async()=>{
        //await homepage.productsLink.click();
        await product.clickViewProduct(item);  //only id to be used of item
    })
    await test.step('5 Verify product detail is opened',async()=>{
        await product.verifyProductDetail(item); // only id to be used of item
    })
    await test.step('6 Increase Qty to 4',async()=>{
        await product.updateQty(item);  //only qty to be used of item
    })
    await test.step('7,8 Add to Cart and view Cart button press', async()=>{
        await product.addtoCart();
        await product.goToCartButton.click();
    })
    await test.step('9 Verify product is displayed with exact qty',async()=>{
        await cart.verifyCartRows(item);
    })
    
})