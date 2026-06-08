import { test, expect } from '@playwright/test';
import { inquiryCreationPage  } from '../pages/inquiryCreation';
import { loginPage } from "../pages/loginPage";
import fs from 'fs';

test.use({viewport:{width:1260,height:655}});
test('Inquiry Creation', async ({ page }) => {
const login = new loginPage(page);
const inquiryCreation = new inquiryCreationPage(page);

 await test.step('Inquiry Creation', async () => { 
  await page.goto(process.env.webAppUrl as string);
  await login.enterusername(process.env.stemusername as string);
  await login.enterpassword(process.env.stempassword as string);
  await login.signIn();
 });
 
  await test.step('Navigate to Inquiry', async () => {
    await login.clickInquiry();
  });
  await test.step('Create New Inquiry', async () => {
    await login.clickCreateNewInquiry();
     await inquiryCreation.customerSelection(process.env.customername as string);
  await inquiryCreation.portSelection(process.env.portname as string);
  await inquiryCreation.vesselSelection(process.env.vesselname as string);
  await inquiryCreation.deliverystartdate();
  await inquiryCreation.deliveryenddate();
  await inquiryCreation.customerCreditTerms(process.env.expectedcustomercreditterms as string);
  await inquiryCreation.sellerPaymentTerms(process.env.expectedsellerpaymentterms as string);
  await inquiryCreation.fuelSelection(process.env.fuel as string);
  await inquiryCreation.sulphurSelection(process.env.sulphur as string);
  await inquiryCreation.isospecSelection(process.env.isospec as string);
  await inquiryCreation.qtymin(process.env.qtymin as string);
  await inquiryCreation.qtymax(process.env.qtymax as string);
  await inquiryCreation.saveInquiry();
  await page.waitForTimeout(5000);
  });
  
  await test.step('Fetching Inquirynumber', async () => {
    await inquiryCreation.inquiryNumberFetching();
    await page.waitForTimeout(5000);
  });

  await test.step('Select Seller', async () => {
    await inquiryCreation.selectSeller(process.env.sellername as string);
  });
  await test.step('Auction Section', async () => {
    await inquiryCreation.autionSection();
  });
  await test.step('Additional Info', async () => {
    await inquiryCreation.additionalInfo();
  });
  await test.step('Margin Section', async () => {
    await inquiryCreation.marginSection(process.env.marginprice as string);
  });
  await test.step('Send Seller Nomination', async () => {
    await inquiryCreation.sendSellerNomination(process.env.stemusername as string);
  });
  await test.step('Send Customer Nomination', async () => {
    await inquiryCreation.sendCustomerNomination(process.env.stemusername as string);
  });
  await page.waitForTimeout(5000);
 });



 

