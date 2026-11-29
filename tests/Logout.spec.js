import {test,expect} from '@playwright/test'



test('Logout from the application',async({page})=>
{
    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('#react-burger-menu-btn').click();
    await page.getByText('Logout').click();
    await expect(page).toHaveURL(/saucedemo.com/)

})