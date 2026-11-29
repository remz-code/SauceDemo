import {test,expect} from '@playwright/test'

test('Products details',async({page})=>
{
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.getByText('Sauce Labs Bike Light').click();
    await page.locator('#add-to-cart').click();
    await page.goBack();
    await page.getByText('Sauce Labs Fleece Jacket').click();
    await page.locator('#add-to-cart').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#continue-shopping').click();
    await page.getByText('Sauce Labs Onesie').click();
    await page.locator('#add-to-cart').click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button',{name:'Checkout'}).click()
    await page.getByPlaceholder('First Name').fill('Remya');
    await page.getByPlaceholder('Last Name').fill('Appu');
    await page.getByPlaceholder('Zip/Postal Code').fill('678552');
    await page.getByText('Continue').click();
    await page.getByText('Finish').click();

    await expect(page.getByText('Thank you for your order!')).toBeVisible();
})