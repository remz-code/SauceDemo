import {test,expect} from '@playwright/test'

test('Add to cart', async({page})=>
{
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.locator('.inventory_item_name ').filter({hasText:'Sauce Labs Backpack'}).click();
     //  await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await expect(page).toHaveURL(/inventory-item.html/);
    await page.getByText('Add to cart').click();
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart/);
    await page.getByRole('button',{name:'Checkout'}).click();

    await page.getByPlaceholder('First Name').fill('Remya');
    await page.getByPlaceholder('Last Name').fill('Appu');
    await page.getByPlaceholder('Zip/Postal Code').fill('678552');
    await page.getByText('Continue').click();
    await page.getByText('Finish').click();

    await expect(page.getByText('Thank you for your order!')).toBeVisible();


})