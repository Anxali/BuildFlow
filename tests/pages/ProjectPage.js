class ProjectPage {
    constructor(page) {
        this.page = page;
        this.btn_back_project = page.getByTestId('button-back-project');
        this.heading_project_details = page.getByTestId('heading-project-details');
        this.input_edit_project_name = page.getByTestId('input-edit-project-name');
        this.textarea_edit_project_description = page.getByTestId('textarea-edit-project-description');
        this.btn_save_project = page.getByTestId('button-save-project');
        this.btn_cancel_edit_project = page.getByTestId('button-cancel-edit-project');
        this.task_card_by_id = page.locator('[data-testid^="task-card-"]');
        this.task_title = page.getByTestId('task-title');
        this.task_description = page.getByTestId('task-description');
        this.btn_create_task = page.getByTestId('button-create-task');
        this.form_create_task = page.getByTestId('form-create-task');
        this.input_task_title = page.getByTestId('input-task-title');
        this.textarea_task_description = page.getByTestId('textarea-task-description');
        this.btn_submit_task = page.getByTestId('button-submit-task');
        this.btn_cancel_task = page.getByTestId('button-cancel-task');
        this.btn_edit_project = page.getByTestId('button-edit-project');
        this.btn_create_project = page.getByTestId('button-create-project');
        this.btn_archive_project = page.getByTestId('button-archive-project');
        this.form_create_project = page.getByTestId('form-create-project');
        this.input_project_name = page.getByTestId('input-project-name');
        this.textarea_project_description = page.getByTestId('textarea-project-description');
        this.btn_submit_project = page.getByTestId('button-submit-project');
        this.btn_cancel_project = page.getByTestId('button-cancel-project');
        this.card_project = page.getByTestId('project-card');
    }

    async enterProjectName(){
        const randomNumber = Math.floor(Math.random()*1000000);
        const projectName = `[Automation] Project ${randomNumber}`
        await this.input_project_name.fill(projectName);
        console.log(`entered project name: ${projectName}`); 
    }

    async enterProjectDescription(){
        await this.textarea_project_description.fill('Test Project');
        console.log('entered description');
    }

    async createProject(){
        await this.clickCreateProject();
        await this.enterProjectName();
        await this.enterProjectDescription();
        await this.btn_submit_project.click();
        console.log('Clicked SUBMIT button');
    }

    async openProject(){
        const count = await this.card_project.count();
        console.log(`${count} projects found`);
        if (count === 0) {
            console.log('no project found');
            return;
        }
        const randomIdx = Math.floor(Math.random * count);
        await this.card_project.nth(randomIdx).click();
        console.log(`opened ${randomIdx} project`);
    }

    async navigateBack(){
        await this.btn_back_project.click();
        console.log('clicked back button');
    }

    async clickCreateProject(){
        await this.btn_create_project.click();
        console.log('Clicked CREATE PROJECT button');
    }

    async assertCreateProjectFields(){
        await expect(this.input_project_name).toBeVisible();
        await expect(this.input_project_name).toBeEnabled();
        await expect(this.textarea_project_description).toBeVisible();
        await expect(this.textarea_project_description).toBeEnabled();
    }

    async assertCreateProjectButtons(){
        await expect(this.btn_cancel_project).toBeVisible();
        await expect(this.btn_submit_project).toBeVisible();
    }

    async cancelCreateProject(){
        await this.btn_cancel_project.click();
    }

    async editProject(){   
    }

}

export default ProjectPage;