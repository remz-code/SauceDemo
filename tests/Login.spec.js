import{test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import {data}  from '../test-data/user.js'
for (const logindata of data)
{
test(`Sauecs Demo webSite- ${logindata.username}`,async({page})=>
{
    const loginPage=new LoginPage(page);
    await loginPage.navigate();
    await loginPage.verifyLogin(logindata.username,logindata.password);
    await expect(page.getByText('Products')).toBeVisible();

})

}
