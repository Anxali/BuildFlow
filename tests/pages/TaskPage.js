class TaskPage {
    constructor(page) {
        this.page = page;
        this.heading_task_details = page.getByTestId('heading-task-details');
        this.input_edit_task_title = page.getByTestId('input-edit-task-title');
        this.textarea_edit_task_description = page.getByTestId('textarea-edit-task-description');
        this.input_edit_task_assignee = page.getByTestId('input-edit-task-assignee');
        this.select_edit_task_priority = page.getByTestId('select-edit-task-priority');
        this.btn_save_task = page.getByTestId('button-save-task');
        this.btn_cancel_edit_task = page.getByTestId('button-cancel-edit-task');
        this.task_detail_title = page.getByTestId('task-detail-title');
        this.task_detail_description = page.getByTestId('task-detail-description');
        this.task_detail_assignee = page.getByTestId('task-detail-assignee');
        this.task_detail_priority = page.getByTestId('task-detail-priority');
        this.btn_add_comment = page.getByTestId('button-add-comment');
        this.textarea_task_comment = page.getByTestId('textarea-task-comment');
        this.btn_post_comment = page.getByTestId('button-post-comment');
        this.btn_cancel_comment = page.getByTestId('button-cancel-comment');
        this.task_status = page.getByTestId('task-status');
        this.button_update_status = page.getByTestId('button-update-status');
        this.btn_status_by_name = page.locator('[data-testid^="button-status-"]');
        this.btn_edit_task = page.getByTestId('button-edit-task');
        this.btn_delete_task = page.getByTestId('button-delete-task');
    }

    async openTask(){}

    async createTask(){}

    async editTask(){}

    async navigateBack(){}

    async assertCreateTaskForm(){}

    async cancelTaskCreation(){}

    async assertTaskDetails(){}

    async updateTaskStatus(){}

    async updateTaskPriority(){}

    async addComment(){}

    async deleteTask(){}

}

export default TaskPage;