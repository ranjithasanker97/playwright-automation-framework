import { expect } from "@playwright/test";
import { basePage } from "./basePage";
import * as fs from 'fs';
export class inquiryListingPage extends basePage {

    async inquirySearch(inquiryNumber: string){
        const searchBox = this.page.locator('.grid-search-group input');
        await searchBox.waitFor({ state: 'visible' });
        await searchBox.click();
        await searchBox.fill(inquiryNumber);
        await searchBox.press('Enter'); 
        await this.page.waitForTimeout(3000);
        console.log('Searching inquiry:', await searchBox.inputValue());
         }
        
    async inquiryEdit(){

    await this.page.locator('.sh-edit').first().click();




    }

}  