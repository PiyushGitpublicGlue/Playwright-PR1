import test from "playwright/test";
import LoginPom from "../pom/loginPom";
import PlanPom from "../pom/planPom";
import ConfigurePom from "../pom/configurePom";

test("login", async({page})=>{
    let loginPom = new LoginPom(page)
    await loginPom.goto()
    await loginPom.fillUserName("root")
    await loginPom.fillPassword("panasonic123")
    let planPom: PlanPom = await loginPom.clickSubmit()
    await planPom.clickPlanBtn()
    await planPom.getProductList()
    let configurePom = new ConfigurePom(page)
    await configurePom.getLineFromConfigurePage()
    
})