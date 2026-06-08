import { basePage } from "./basePage";
export class loginPage extends basePage {
 
async enterusername(username : string){
 

    await this.page.getByPlaceholder('Username or email address').fill(username);

}
async enterpassword(password : string){
 
await this.page.getByPlaceholder('Password').nth(1).fill(password);

}
async signIn(){
 
await this.page.getByRole('button', { name: 'Sign In' }).click();

}
async clickInquiry(){
    await this.page.locator('.icon-menu-item').nth(4).click();
}
async clickCreateNewInquiry(){
    await this.page.locator('button[label="NEW"]').click();
}
}
