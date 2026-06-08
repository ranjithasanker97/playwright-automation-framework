import { expect } from "@playwright/test";
import { basePage } from "./basePage";
import * as fs from 'fs';
export class inquiryCreationPage extends basePage {


async customerSelection(customernamesearch : string){
 
 await this.page.locator('.p-dropdown-clearable').nth(2).click();
  await this.page.locator('.p-dropdown-filter').fill(customernamesearch);
  await this.page.getByRole('option', { name: customernamesearch }).click();
}

async portSelection(portnamesearch : string){
 
 await this.page.locator('.p-dropdown-clearable').nth(3).click();
  await this.page.locator('.p-dropdown-filter').fill(portnamesearch);
  await this.page.getByRole('option', { name: portnamesearch }).click();

}

async vesselSelection(vesselnamesearch : string){
 
 await this.page.locator('.p-dropdown-clearable').nth(4).click();
  await this.page.locator('.p-dropdown-filter').fill(vesselnamesearch);
  await this.page.getByRole('option', { name: vesselnamesearch }).click();

}
async deliverystartdate() {
    await this.page.locator('#deliveryStartDate').click();
    await this.page.locator('.p-datepicker-today').click();
  }

  async deliveryenddate() {
    await this.page.locator('#deliveryEndDate').click();
    await this.page.locator('.p-datepicker-today').click();
  }
async customerCreditTerms(cterm: string){
    await this.page.locator('#frm-expectedCustomerCreditTerms').fill(cterm)
}
async sellerPaymentTerms(sterm: string){
    await this.page.locator('#frm-expectedSellerPaymentTerms').fill(sterm)
}

async fuelSelection(fuelnamesearch : string){
    await this.page.locator('.p-dropdown-clearable').nth(13).click();
    await this.page.locator('.p-dropdown-filter').fill(fuelnamesearch);
     await this.page.getByRole('option', { name: fuelnamesearch }).click();

}
async sulphurSelection(sulphurnamesearch : string){
    await this.page.locator('.p-dropdown-clearable').nth(14).click();
    await this.page.locator('.p-dropdown-filter').fill(sulphurnamesearch);
     await this.page.getByRole('option', { name: sulphurnamesearch }).click();

}
async isospecSelection(isospecnamesearch : string){
    await this.page.locator('.p-dropdown-clearable').nth(15).click();
    await this.page.locator('.p-dropdown-filter').fill(isospecnamesearch);
     await this.page.getByRole('option', { name: isospecnamesearch }).click();

}
async qtymin(qtymin : string){
  await this.page.locator('#frm-quantityMin').fill(qtymin)
}
async qtymax(qtymax : string){
  await this.page.locator('#frm-quantityMax').fill(qtymax)
}
async saveInquiry(){
  await this.page.getByRole('button', { name: 'Submit' }).click();
  await this.page.getByRole('button', { name: 'Yes' }).click();
}
async inquiryNumberFetching() {
    const inquiryNumber =await this.page.locator('span.detail-header__title').textContent();
    console.log('Inquiry Number:', inquiryNumber);
    fs.writeFileSync('inquiryJobNo.txt',inquiryNumber ?? '');
    return inquiryNumber;


    //await this.page.locator('.sh-edit').first().click();
}
 
async selectSeller(sellername : string){
  await this.page.locator(`tr:has-text("${sellername}") .p-checkbox-box`).first().click();

}
async autionSection(){
  await this.page.getByText('Auction').click();
  await this.page.locator("input.p-inputnumber-input").fill("100");
  await this.page.locator("body").click();
}
async additionalInfo(){
  await this.page.locator(".p-radiobutton-box").click();
}
async marginSection(marginprice : string){
  await this.page.getByText('Nomination Email').click();
  await this.page.locator('input.p-inputnumber-input').nth(2).fill(marginprice);
  await this.page.locator("body").click();
}
async sendSellerNomination(stemusername : string){
  await this.page.getByRole('button', { name: 'Send Nomination' }).click();
  await this.page.locator('span:has-text("Send Email")').nth(2).click();
   const toField = this.page.locator('#frm-to').first();

    await toField.click();

    // Existing emails clear
    await toField.press('Control+A');
    await toField.press('Backspace');

    // New email enter
    await toField.fill(stemusername);

    console.log('Entered Email:', stemusername);
    const ccField = this.page.locator('#frm-cc').first();

    await ccField.click();

    // Existing emails clear
    await ccField.press('Control+A');
    await ccField.press('Backspace');
    await this.page.locator('button[ptooltip="[ctrl + s]"]').click();
}
async sendCustomerNomination(stemusername : string){
  await this.page.locator('tr:has-text("Confirm") .p-checkbox-box').click();
  await this.page.getByRole('button', { name: 'Send Confirmation' }).click();
  await this.page.locator('span:has-text("Yes")').click();
  const toField = this.page.locator('#frm-to').first();

    await toField.click();

    // Existing emails clear
    await toField.press('Control+A');
    await toField.press('Backspace');

    // New email enter
    await toField.fill(stemusername);

    console.log('Entered Email:', stemusername);
    const ccField = this.page.locator('#frm-cc').first();

    await ccField.click();

    // Existing emails clear
    await ccField.press('Control+A');
    await ccField.press('Backspace');
    await this.page.locator('button[ptooltip="[ctrl + s]"]').click();
}

}

