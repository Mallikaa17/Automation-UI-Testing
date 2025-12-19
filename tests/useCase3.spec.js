const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const config = require('../utils/config');

test.describe('Use Case 3 | Learning Instance API Verification', () => {

    test('should fetch learning instance details using auth token', async ({ page }) => {

        const authPage = new LoginPage(page);
        let authToken;

        // ---------- Capture Auth Token ----------
        page.on('request', req => {
            const reqHeaders = req.headers();
            if (!authToken && reqHeaders['x-authorization']) {
                authToken = reqHeaders['x-authorization'];
            }
        });

        // ---------- Login ----------
        await authPage.navigate(config.baseURL);
        await authPage.login(config.username, config.password);
        await authPage.verifyLoginSuccess();

        // ---------- Trigger API-related UI Flow ----------
        await page.locator('button:has-text("AI")').click();
        await page.waitForTimeout(1200);
        await page.locator('text=Document Automation').click();
        await page.waitForTimeout(2500);

        // ---------- API Parameters ----------
        const instanceId = '33DED827-3DC4-4201-B478-7C15B94AF522';
        const langId = 'B62EFA19-3592-4D2B-910A-E9C1C7DAE1A9';
        const providerKey = 'B4DBACBA-5C86-4E32-A522-F668D48CC74B';

        const endpoint = `https://community.cloud.automationanywhere.digital/cognitive/v3/domains/${instanceId}?language=${langId}&provider=${providerKey}`;

        // ---------- API Call via Browser Context ----------
        const apiResult = await page.evaluate(async ({ endpoint, authToken }) => {
            const res = await fetch(endpoint, {
                headers: {
                    'x-authorization': authToken
                }
            });

            return {
                statusCode: res.status,
                payload: await res.json()
            };
        }, { endpoint, authToken });

        // ---------- Assertions ----------
        expect(apiResult.statusCode).toBe(200);

        const data = apiResult.payload;

        expect(data.id).toBe(instanceId);
        expect(data).toHaveProperty('name');
        expect(data).toHaveProperty('provider');
        expect(data).toHaveProperty('language');
        expect(data).toHaveProperty('domainObjects');
        expect(Array.isArray(data.domainObjects)).toBe(true);
    });

});
