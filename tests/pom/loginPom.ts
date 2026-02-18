import { Locator, Page } from "playwright";
import PlanPom from "./planPom";

export default class LoginPom{
    
    //instance variables
    
    private userNameTB: Locator
    private passwordTB: Locator
    private submitBtn: Locator
    private page: Page

    constructor(page:Page){
        this.page = page
        this.userNameTB = this.page.locator("#username")
        this.passwordTB = this.page.locator("#password")
        this.submitBtn = this.page.locator("#submit")
    }

    //methods

    public async goto(){
        await this.page.goto("/")
    }

    public async fillUserName(userName:string):Promise<LoginPom>{
        await this.userNameTB.fill(userName)
        return this
    }

    public async fillPassword(password:string):Promise<LoginPom>{
        await this.passwordTB.fill(password)
        return this
    }

    public async clickSubmit():Promise<PlanPom>{
        await this.submitBtn.click()
        return new PlanPom(this.page)
    }

    /*public async fillDetails(userName: string, password: string):Promise<PlanPom>{
        await this.fillUserName(userName)
        await this.fillPassword(password)
        return await this.clickSubmit()
    }*/
}