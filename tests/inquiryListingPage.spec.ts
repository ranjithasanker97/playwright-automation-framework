import { test, expect } from '@playwright/test';
import { inquiryCreationPage  } from '../pages/inquiryCreation';
import { loginPage } from "../pages/loginPage";
import { inquiryListingPage } from '../pages/inquiryListing';
import fs from 'fs';

test.use({viewport:{width:1260,height:655}});
test('Inquiry Creation', async ({ page }) => {
const login = new loginPage(page);
const inquirylisting = new inquiryListingPage(page);
const inquiryNumber = fs.readFileSync('inquiryJobNo.txt', 'utf-8').trim();


 await test.step('Login to application', async () => { 
  await page.goto(process.env.webAppUrl as string);
  await login.enterusername(process.env.stemusername as string);
  await login.enterpassword(process.env.stempassword as string);
  await login.signIn();
 });
 
  await test.step('Navigate to Inquiry', async () => {
    await login.clickInquiry();
  });

  await test.step('Search inquiry number', async () => {
    await inquirylisting.inquirySearch(inquiryNumber);
    await page.waitForTimeout(5000);
  });
  await test.step('Edit Inquiry', async () => { 
    await inquirylisting.inquiryEdit();
  });
  await page.waitForTimeout(10000);
});