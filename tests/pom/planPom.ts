import { Locator, Page } from "playwright";

export default class PlanPom{
    private page:Page
    private planBtn: Locator
    private clickOnFirstProduct: Locator
    private getProductName: Locator

    constructor(page:Page){
        this.page = page
        this.planBtn = this.page.locator("#idPlanMenu")
        this.clickOnFirstProduct = this.page.locator("//div[@id='productListTable'] //div //span").first()
        this.getProductName = this.page.locator("//div[@id='productListTable'] //div //span")
    }

    public async clickPlanBtn():Promise<PlanPom>{
        await this.planBtn.click()
        return this
    }

    public async getProductList():Promise<PlanPom>{
        await this.clickOnFirstProduct.click()
        let list = await this.getProductName.allInnerTexts()
        console.log(list)
        return this
    }
}