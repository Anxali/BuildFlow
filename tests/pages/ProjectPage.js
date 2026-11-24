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
        this.btn_archive_project = page.getByTestId('button-archive-project');
    }

    async createProject(){}

    async openProject(){}

    async navigateBack(){}

    async clickCreateProject(){}

    async assertCreateProjectFields(){}

    async assertCreateProjectButtons(){}

    async cancelCreateProject(){}

    async editProject(){}

}

export default ProjectPage;