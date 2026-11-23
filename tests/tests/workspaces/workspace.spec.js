import {test, expect} from '../../fixtures.js';
import WorkspacePage from '../../pages/WorkspacePage';
import LoginPage from '../../pages/LoginPage';
import fs from 'node:fs';
import path from 'node:path';

const secrets = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../secrets.json'), 'utf-8'));

test.beforeEach('Login', async({page, loginPage})=>{

    await page.goto('http://localhost:5173/login');
    await loginPage.enterEmail(secrets.validUser.email);
    await loginPage.enterPassword(secrets.validUser.password);
    await loginPage.clickLogin();
    await expect(page).toHaveURL(/workspaces/);

});

test('Open existing workspace', async({workspacePage})=>{
    await workspacePage.clickWorkspaceCards();
});

test('Navigate back to Workspaces page', async({page})=>{});

test('Create a new workspace', async({page})=>{});

test('Create workspace without mandatory fields', async({page})=>{});

test('Create workspace using special chars', async({page})=>{});

test('Cancel Workspace creation', async({page})=>{});

test('Validate create workspace form', async({page})=>{});