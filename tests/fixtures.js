import {test as base, expect} from '@playwright/test'
import LoginPage from './pages/LoginPage.js';
import WorkspacePage from './pages/WorkspacePage.js';

export const test = base.extend({
    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },

    workspacePage: async ({page}, use) => {
        await use(new WorkspacePage(page));
    }
})

export {expect};