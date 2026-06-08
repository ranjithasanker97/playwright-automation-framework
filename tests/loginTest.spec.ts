import { test, expect } from '@playwright/test';
import { loginPage } from "../pages/loginPage";

test.use({viewport:{width:1260,height:655}});

test('Login Validation', async ({ page }) => {
const login = new loginPage(page);

 await test.step('TC_01 Navigating to URL', async () => { 
  await page.goto(process.env.webAppUrl as string);
  await login.enterusername(process.env.stemusername as string);
  await login.enterpassword(process.env.stempassword as string);
  await login.signIn();
  await login.clickInquiry();
  await login.clickCreateNewInquiry();
  await expect(page.getByText('Create New Inquiry')).toBeVisible();
 });
});