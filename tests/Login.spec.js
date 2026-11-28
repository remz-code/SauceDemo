import{test,expect} from '@playwright/test'

import { LoginPage } from '../pages/LoginPage'

test('Sauecs Demo webSite',async({page})=>
{
    const loginPage=new LoginPage(page);
    await loginPage.navigate();
    await loginPage.verifyLogin('standard_user','secret_sauce');
    await expect(page.getByText('Products')).toBeVisible();

})
