const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const config = require('../utils/config');

test.describe('Use Case 1 | Task Bot with Message Box', () => {

    test('should create a task bot and add Message Box action', async ({ page }) => {

        // ---------- Login ----------
        const login = new LoginPage(page);
        await login.navigate(config.baseURL);
        await login.login(config.username, config.password);
        await login.verifyLoginSuccess();

        // ---------- Navigate to Automations ----------
        await page.locator('a[name="automations"]').click();
        await page.waitForLoadState('networkidle');

        // ---------- Create Task Bot ----------
        await page.locator('button:has-text("Create")').nth(0).click();
        await page.waitForTimeout(1200);

        const taskBotBtn = page.locator('button[name="createTaskbot"]');
        await expect(taskBotBtn).toBeVisible();
        await taskBotBtn.click();

        // ---------- Enter Bot Details ----------
        const uniqueBotName = `MsgBoxBot_${new Date().getTime()}`;
        const botNameField = page.locator('input[name="name"]');
        await expect(botNameField).toBeVisible();
        await botNameField.type(uniqueBotName, { delay: 50 });

        await page.locator('button:has-text("Create & edit")').click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(4000);

        // ---------- Add Message Box Action ----------
        const actionSearch = page.locator('input[placeholder="Search actions"]');
        await expect(actionSearch).toBeVisible({ timeout: 10000 });
        await actionSearch.fill('Message Box');

        const msgBoxAction = page.locator('text=Message box').first();
        await expect(msgBoxAction).toBeVisible();
        await msgBoxAction.dblclick();

        // ---------- Validate Configuration Panel ----------
        const actionConfigInput = page.locator('textarea, input[type="text"]').first();
        await expect(actionConfigInput).toBeVisible();

        // ---------- Save Bot ----------
        const saveButton = page.locator('button:has-text("Save")').first();
        await expect(saveButton).toBeVisible();
        await saveButton.click();

        await page.waitForTimeout(3000);
    });

});
