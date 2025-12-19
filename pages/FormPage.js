class FormPage {
    constructor(page) {
        this.page = page;
    }

    async createNewForm(formName) {
        await this.page.click('button[name="createOptions"]');
        await this.page.waitForTimeout(1000);
        await this.page.click('text=Form…');
        await this.page.waitForTimeout(1500);
        await this.page.fill('input[name="name"][placeholder="Required"]', formName);
        await this.page.click('button:has-text("Create & edit")');
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(3000);
        
        const frameElement = this.page.frameLocator('iframe');
        this.frame = frameElement;
        await this.page.waitForTimeout(2000);
    }

    async addElements() {
        const canvas = this.frame.locator('.formcanvas__leftpane');
        
        const textBoxButton = this.frame.locator('button:has-text("Text Box")').last();
        await textBoxButton.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(500);
        
        const textBoxBox = await textBoxButton.boundingBox();
        const canvasBox = await canvas.boundingBox();
        
        await this.page.mouse.move(textBoxBox.x + 10, textBoxBox.y + 10);
        await this.page.mouse.down();
        await this.page.waitForTimeout(100);
        await this.page.mouse.move(canvasBox.x + 200, canvasBox.y + 100, { steps: 10 });
        await this.page.waitForTimeout(100);
        await this.page.mouse.up();
        await this.page.waitForTimeout(2000);
        
        const selectFileButton = this.frame.locator('button:has-text("Select File")');
        await selectFileButton.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(500);
        
        const selectFileBox = await selectFileButton.boundingBox();
        
        await this.page.mouse.move(selectFileBox.x + 10, selectFileBox.y + 10);
        await this.page.mouse.down();
        await this.page.waitForTimeout(100);
        await this.page.mouse.move(canvasBox.x + 200, canvasBox.y + 300, { steps: 10 });
        await this.page.waitForTimeout(100);
        await this.page.mouse.up();
        await this.page.waitForTimeout(2000);
    }

    async verifyElements() {
        await this.frame.locator('button:has-text("Text Box")').last().click();
        await this.page.waitForTimeout(500);
        
        await this.frame.locator('button:has-text("Select File")').click();
        await this.page.waitForTimeout(500);
    }

    async testFormPreview(filePath) {
        await this.frame.locator('button[name="preview"]').click();
        await this.page.waitForTimeout(2000);
        await this.frame.locator('input[type="text"]').fill('Test data');
        await this.frame.locator('input[type="file"]').setInputFiles(filePath);
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(1000);
    }

    async save() {
        await this.frame.locator('button[name="save"]').click();
        await this.page.waitForTimeout(1500);
    }
}

module.exports = FormPage;