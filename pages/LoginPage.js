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
        this.username.fill(user);
        this.password.fill(pass);
        this.loginButton.click();
    }

}