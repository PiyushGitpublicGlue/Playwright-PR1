import { Locator, Page } from "playwright";

export default class ConfigurePom{
    private page:Page
    private configureBtn: Locator
    private lineMenuOnConfigureBtn: Locator
    private lineInformation: Locator

    constructor(page:Page){
        this.page = page
        this.configureBtn = this.page.locator("#idConfigureMenu")
        this.lineMenuOnConfigureBtn = this.page.locator("#idConfigureProductionLine")
        this.lineInformation = this.page.locator("#headerTitle")
    }

    public async getLineFromConfigurePage():Promise<ConfigurePom>{
        await this.configureBtn.click()
        await this.lineMenuOnConfigureBtn.click()
        let lineInformation = await this.lineInformation.innerText()
        console.log(`line information : ${lineInformation}`)
        return this
    }
}