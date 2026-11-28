export class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.username=page.getByPlaceholder('Username');
        this.password=page.getByPlaceholder('Password');
        this.loginButton=page.getByRole('button',{name:'Login'});
    }

    async navigate()
    {
         this.page.goto('https://www.saucedemo.com/');
    }

    async verifyLogin(user,pass)
    {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }

}