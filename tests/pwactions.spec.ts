import {test,expect,Locator} from '@playwright/test';

test('text input actions', async({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const inputtext:Locator=page.locator('#name');
    await expect(inputtext).toBeVisible();
    await expect(inputtext).toBeEnabled();

    const maxlength: any=await inputtext.getAttribute('maxlength');
    expect(maxlength).toBe('15');

    await inputtext.fill('premchand');
    console.log("textinput of first element:" ,await inputtext.inputValue());






})

test.only('test checkboxes', async({page})=> {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const sundaycheckbox: Locator=page.getByLabel('sunday');
    await sundaycheckbox.check();
    await expect(sundaycheckbox).toBeChecked();

    await page.waitForTimeout(3000);












})