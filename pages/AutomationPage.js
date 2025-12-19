class AutomationPage {
    constructor(page) {
        this.page = page;
        this.automationMenu = 'a[name="automations"]';
        this.createBotButton = 'text=Create a bot';
        this.nameInput = 'input[name="name"]';
        this.descriptionInput = 'input[name="description"]';
        this.createAndEditButton = 'button:has-text("Create & edit")';
        this.searchActionsInput = 'input[placeholder="Search actions"]';
        this.messageBoxAction = 'button:has-text("Message box")';
        this.saveButton = 'button[name="save"]';
    }

    async navigateToAutomation() {
        await this.page.click(this.automationMenu);
        await this.page.waitForLoadState('networkidle');
    }

    async clickCreateBot() {
        await this.page.click(this.createBotButton);
        await this.page.waitForTimeout(1000);
    }

    async fillBotDetails(name, description) {
        await this.page.fill(this.nameInput, name);
        if (description) {
            await this.page.fill(this.descriptionInput, description);
        }
    }

    async clickCreateAndEdit() {
        await this.page.click(this.createAndEditButton);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
    }

    async addMessageBox() {
        await this.page.fill(this.searchActionsInput, 'Message box');
        await this.page.waitForTimeout(500);
        await this.page.dblclick(this.messageBoxAction);
        await this.page.waitForTimeout(1500);
    }

    async saveBot() {
        await this.page.waitForSelector('button[name="save"]:not([data-input-status="DISABLED"])', { timeout: 10000 });
        await this.page.click('button[name="save"]');
        await this.page.waitForTimeout(1500);
    }
}

module.exports = AutomationPage;