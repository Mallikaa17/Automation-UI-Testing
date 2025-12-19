class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = 'input[name="username"]';
        this.passwordInput = 'input[name="password"]';
        this.loginButton = 'button[name="submitLogin"][type="submit"]';
    }

    async navigate(url) {
        await this.page.goto(url);
        await this.page.waitForLoadState('networkidle');
    }

    async login(username, password) {
        await this.page.fill(this.emailInput, username);
        await this.page.waitForTimeout(500);
        await this.page.fill(this.passwordInput, password);
        await this.page.waitForTimeout(500);
        await this.page.click(this.loginButton);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
    }

    async verifyLoginSuccess() {
        await this.page.waitForSelector('a[name="automations"]', { timeout: 15000 });
    }
}

module.exports = LoginPage;