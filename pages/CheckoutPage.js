export class checkoutPage {
    constructor (page) {
        this.page = page;
        this.firstName =page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.postalCode = page.getByPlaceholder("Zip/Postal Code");
        this.continuebtn = page.locator("//input[contains(@name,'continue')]")
    }



    async checkoutform(first_Name,Last_name,Zip_Code){
        await this.firstName.fill(first_Name);
        await this.lastName.fill(Last_name);
        await this.postalCode.fill(Zip_Code);
        await this.continuebtn.click();
    }
    
}