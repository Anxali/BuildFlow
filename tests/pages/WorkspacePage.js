import {expect} from '@playwright/test'

class WorkspacePage {
    constructor(page) {
        this.page = page;
        this.heading_workspaces = page.getByTestId('heading-workspaces');
        this.btn_create_workspace = page.getByTestId('button-create-workspace');
        this.form_create_workspace = page.getByTestId('form-create-workspace');
        this.heading_create_workspace = page.getByTestId('heading-create-workspace');
        this.input_workspace_name = page.getByTestId('input-workspace-name');
        this.textarea_workspace_description = page.getByTestId('textarea-workspace-description');
        this.btn_submit_workspace = page.getByTestId('button-submit-workspace');
        this.btn_cancel_workspace = page.getByTestId('button-cancel-workspace');
        this.workspace_card_container = page.getByTestId('workspace-card-container');
        this.workspace_card = page.getByTestId('workspace-card');
        this.workspace_card_by_id = page.locator('[data-testid^="workspace-card-"]');
        this.workspace_name = page.getByTestId('workspace-name');
        this.workspace_description = page.getByTestId('workspace-description');
        this.btn_back_workspace = page.getByTestId('button-back-workspace');
        this.heading_workspace_details = page.getByTestId('heading-workspace-details');
        this.input_edit_workspace_name = page.getByTestId('input-edit-workspace-name');
        this.textarea_edit_workspace_description = page.getByTestId('textarea-edit-workspace-description');
        this.btn_save_workspace = page.getByTestId('button-save-workspace');
        this.btn_cancel_edit_workspace = page.getByTestId('button-cancel-edit-workspace');
        this.btn_create_project = page.getByTestId('button-create-project');
        this.form_create_project = page.getByTestId('form-create-project');
        this.input_project_name = page.getByTestId('input-project-name');
        this.textarea_project_description = page.getByTestId('textarea-project-description');
        this.btn_submit_project = page.getByTestId('button-submit-project');
        this.btn_cancel_project = page.getByTestId('button-cancel-project');
        this.btn_edit_workspace = page.getByTestId('button-edit-workspace');
        this.btn_archive_workspace = page.getByTestId('button-archive-workspace');
        this.project_card_by_id = page.locator('[data-testid^="project-card-"]');
        this.project_name = page.getByTestId('project-name');
        this.project_description = page.getByTestId('project-description');
        this.current_workspace_name = page.getByTestId('current-workspace-name');
        this.current_workspace_description = page.getByTestId('current-workspace-description');
    }

    async clickWorkspaceCards(){
        const count = await this.workspace_card.count();
        console.log('total workspaces: ', count);
        const randomIndex = Math.floor(Math.random() * count);
        const curr_workspace_name = await this.workspace_name.nth(randomIndex).innerText();
        const curr_workspace_desc = await this.workspace_description.nth(randomIndex).innerText();
        await this.workspace_card.nth(randomIndex).click();
        console.log(`clicked ${randomIndex}th workspace name:${curr_workspace_name} description:${curr_workspace_desc}`);
        await expect(this.current_workspace_name).toHaveText(curr_workspace_name);
        await expect(this.current_workspace_description).toHaveText(curr_workspace_desc);
        
        
    }

    async clickCreateWorkspace(){
        await this.btn_create_workspace.click();
        console.log('Clicked create workspace button');
    }

    async assertCreateFormTitle(){
        await expect(this.heading_create_workspace).toBeVisible();
        console.log('Workspace title visible');
    }

    async assertCreateFormButtons(){
        await expect(this.btn_submit_workspace).toBeVisible();
        console.log('CREATE button visible');
        await expect(this.btn_cancel_workspace).toBeVisible();
        console.log('CANCEL button visible');
    }

    async assertCreateFormFields(){
        await expect(this.input_workspace_name).toBeVisible();
        console.log('input name field visible');
        await expect(this.input_workspace_name).toBeEnabled();
        console.log('input name field enable');
        await expect(this.textarea_workspace_description).toBeVisible();
        console.log('input description visible');
        await expect(this.textarea_workspace_description).toBeEnabled();
        console.log('input description enable');
    }

    async enterWorkspaceName(){
        const randomNumber = Math.floor(Math.random()*1000000);
        const workspaceName = `[Automation] Test Workspace ${randomNumber}`
        await this.input_workspace_name.fill(workspaceName);
        console.log(`entered workspace name: ${workspaceName}`);
        return workspaceName;
    }

    async enterWorkspaceDescription(){
        const workspaceDescription = "Workspace created automatically by Playwright test automation.";
        await this.textarea_workspace_description.fill(workspaceDescription);
        console.log(`entered description: ${workspaceDescription}`);
        return workspaceDescription;
    }

    async clickCancel(){
        await this.btn_cancel_workspace.click();
        console.log('Clicked CANCEL button');
    }

    async clickCreate(){
        await this.btn_submit_workspace.click();
        console.log('Clicked CREATE button');
    }

    async clickBackButton(){
        await this.btn_back_workspace.click();
        await expect(this.heading_workspaces).toBeVisible();
    }

    async createWorkspace(){
        const workspaceName = await this.enterWorkspaceName();
        const workspaceDescription = await this.enterWorkspaceDescription();
        await this.clickCreate();
        const createdCard = this.workspace_card.filter({ hasText: workspaceName });
        await expect(createdCard).toContainText(workspaceDescription);
        console.log(`Workspace created successfully`);
    }

    async editWorkspace(){}

}

export default WorkspacePage;