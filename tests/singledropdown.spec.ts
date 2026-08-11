import{test,expect,Locator} from '@playwright/test'

test('single dropdown handles', async({page})=> {
await page.goto("https://testautomationpractice.blogspot.com/");

//await page.locator('#country').selectOption('India');
//await page.locator('#country').selectOption({label:'India'});
//await page.locator('#country').selectOption({value:'uk'});
//await page.locator('#country').selectOption({index:3});

//2.check noof options present in the dropdown
const dropdowncount:Locator=page.locator('#country>option');
await expect(dropdowncount).toHaveCount(10);
//3.check all options present in dropdown
const optionstext:string[]=(await dropdowncount.allTextContents()).map(text=>text.trim());
console.log(optionstext);


await page.waitForTimeout(5000);





})
