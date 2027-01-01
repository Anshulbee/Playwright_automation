import {test} from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { Products } from '../Pages/Products';
import { RegisterNewUser } from '../Pages/RegisterNewUser';
import { RegisterAccountInfo } from '../Pages/RegisterAccountInfo';
import { Cart } from '../Pages/Cart';
import { CartItem } from '../Types/CartItem';
import { Checkout } from '../Pages/Checkout';

//let homepage:HomePage;
//let product:Products
//let register:RegisterNewUser;
//let registerInfo:RegisterAccountInfo;
//let cart:Cart;


/*test.beforeEach(async({page})=>
{
    homepage = new HomePage(page);
    product = new Products(page);
    register = new RegisterNewUser(page);
    registerInfo = new RegisterAccountInfo(page);
    cart = new Cart(page);
})*/

test('Case 14. Place Order - Register while checkout ',async({page})=> {
    const name = 'Avyukt';
    const email = 'avyukt@gmail.com';
    
    const password = 'ab222';
    const title = 'Mr.';
    const dayDOB = '21';
    const monDOB = 'February';
    const yearDOB = '2018';
    const checkNewsletter = 'Y';
    const checkSpecialoffer = 'Y';
    const firstName = 'Avyukt';
    const lastName = 'Basra';
    const company = '';
    const address = 'WZ-223A Vir ngr';
    const address2 = '';
    const country = 'India';
    const state = 'Delhi';
    const zip = '110058';
    const mobile = '1234567';
    const city = 'New Delhi';

    const homepage = new HomePage(page);
    const product = new Products(page);
    const register = new RegisterNewUser(page);
    const registerInfo = new RegisterAccountInfo(page);
    const cart = new Cart(page);
    const checkOut = new Checkout(page);

    const expectedItems: CartItem[] = [
        {id: 1, name: 'Blue Top', unitPrice: 500, quantity:1},
        {id: 2, name: 'Men Tshirt', unitPrice: 400, quantity:2}
    ];
    await test.step('1,2 Launch browser and navigate to the url', async()=>{
        await homepage.goto();
    })
    await test.step('3 Verify homepage is visible', async()=> {
        await homepage.verifyPageVisible();
    })
    await test.step('4,5 Add products to Cart and click go to cart', async() => {
        //await homepage.productsLink.click();
        await product.addItems(expectedItems);
    })
    await test.step('6 Verify that cart page is visible',async() => {
        await cart.verifyCartRows(expectedItems);
    })
    await test.step('7, Click proceed to checkout', async()=> {
        await cart.proceedButton.click();
    })
    await test.step('8 Click Register/Login button',async()=> {
        await cart.registerLoginLink.click();
    })
    await test.step('9 Fill details in Signup and create account', async()=>{
        await register.signup(name,email);
        await registerInfo.AccountInfoFillForm(name,email,password,title,dayDOB,monDOB,yearDOB
            ,checkNewsletter,checkSpecialoffer,firstName,lastName
            ,company,address,address2,country,state,city,zip,mobile);
    })
    await test.step('10 Verify account created visible and click continue button', async() => {
        await registerInfo.verifyAccountCreatedVisibleAndContinue();
    })
    await test.step('11,12,13 Verify logged in as username at top', async() => {
        await homepage.showUsernameAsLoggedIn(firstName);
        await homepage.cartLink.click();
        await cart.proceedButton.click();
    })
    await test.step('14 Verify Address and Review your order', async() => {
        await checkOut.verifyAddressDetails(title,firstName,lastName,address,address2,country,state,city,zip,mobile);
        await checkOut.verifyCartItems(expectedItems);
    })
    await test.step('15 Enter description in comment text area and click place order',async() => {
        await checkOut.textArea.fill('abcdefg TEsting');
        await checkOut.placeOrderButton.click();
    })

})
