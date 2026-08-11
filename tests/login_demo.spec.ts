import {test,expect} from '@playwright/test'

test('my first demo login page' , async({page}) => {

    await page.goto('https://demo.applitools.com/')
   // await page.pause()
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('chandu');

    await page.getByRole('textbox', { name: 'Enter your password' }).fill('prem123');

    await page.getByRole('link', { name: 'Sign in' }).click();
    

})