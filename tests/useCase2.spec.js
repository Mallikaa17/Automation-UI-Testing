const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const FormPage = require('../pages/FormPage');
const config = require('../utils/config');
const path = require('path');

test.describe('Use Case 2 | Form Builder Automation', () => {

    test('should build a form with text input and file upload', async ({ page }) => {

        // ---------- Initialize Pages ----------
        const authPage = new LoginPage(page);
        const builderPage = new FormPage(page);

        // ---------- Login ----------
        await authPage.navigate(config.baseURL);
        await authPage.login(config.username, config.password);
        await authPage.verifyLoginSuccess();

        // ---------- Navigate to Automations ----------
        await page.locator('a[name="automations"]').click();
        await page.waitForLoadState('networkidle');

        // ---------- Create New Form ----------
        const dynamicFormName = `AutoForm_${new Date().getTime()}`;
        await builderPage.createNewForm(dynamicFormName);

        // ---------- Add & Validate Form Elements ----------
        await builderPage.addElements();
        await builderPage.verifyElements();

        // ---------- Save Draft ----------
        await builderPage.save();

        // ---------- Preview & Upload File ----------
        const uploadFile = path.resolve(__dirname, '../test-files/sample.txt');
        await builderPage.testFormPreview(uploadFile);

        // ---------- Final Save ----------
        await builderPage.save();
    });

});
