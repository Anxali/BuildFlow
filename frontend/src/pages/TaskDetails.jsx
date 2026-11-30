import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./TaskDetails.css";

function TaskDetails() {

    const {id} = useParams();
    const [task, setTask] = useState({});
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [assignee, setAssignee] = useState("");
    const [priority, setPriority] = useState("");
    const [showCommentForm, setShowCommentForm] = useState(false); 
    const [commentText, setCommentText] = useState("");
    const [users, setUsers] = useState([]);
    const statuses = ["ToDo", "In Progress", "Done", "Blocked", "Cancelled", "Backlog"];
    const navigate = useNavigate();

    async function fetchAllUsers() {
        const response = await fetch('http://localhost:3000/api/user/get-all', {
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            return console.log(data.message);
        }

        setUsers(data.users);
    }

    async function fetchTaskDetails(){
        const response = await fetch(`http://localhost:3000/api/task/get/${id}`, {credentials:"include"})
        const data = await response.json();

        setTask(data.task);
    }

    async function handleAddComment(){
        const response = await fetch(`http://localhost:3000/api/task/comment/${id}`, {method:'PUT', headers:{'Content-type':'application/json'},body:JSON.stringify({text:commentText}), credentials:"include"});
        const data = await response.json();

        if(!response.ok){
            return console.log(data.message);
        }

        setCommentText("")
        setShowCommentForm(false)
        setTask(prevTask=>({...prevTask, comments: data.comments}))

    }

    async function handleUpdateStatus(newStatus){
        const response = await fetch(`http://localhost:3000/api/task/update/${id}`, {method:"PATCH", headers:{'Content-type':'application/json'}, body:JSON.stringify({status: newStatus}), credentials:"include"});
        const data = await response.json();
        if(!response.ok){
            console.log(data.message); return;
        }

        setTask(data.task);
    }

    function startEditing(){
        setTitle(task.title);
        setDescription(task.description);
        setAssignee(task.assignee);
        setPriority(task.priority);

        setIsEditing(true);
    }

    function cancelEdit(){
        setIsEditing(false);
    }

    async function handleSaveEdit(){
        const response = await fetch(`http://localhost:3000/api/task/update/${id}`, {method:"PATCH", headers:{'Content-type':'application/json'}, body:JSON.stringify({title, description, assignee, priority}), credentials:"include"});
        const data = await response.json();

        if(!response.ok){
            return console.log(data.message);
        }

        setTask(data.task);
        setIsEditing(false);
    }

    async function handleDeleteTask(){
        const confirmed = window.confirm("Are you sure you want to delete this task?");
        if (!confirmed) return;
        
        const response=await fetch(`http://localhost:3000/api/task/delete/${id}`, {method:"DELETE", credentials:"include"})
        const data = await response.json()

        if(!response.ok){
            return console.log(data.message)
        }

        navigate(-1)
    }

    useEffect(()=>{
        fetchTaskDetails();
        fetchAllUsers();
    },[id])

    return(
        <div className="task-details-outer-container">
        <div className="task-details-container">

            <h1 data-testid="heading-task-details">Task Details</h1>
            {isEditing ? (<>
                    <input data-testid="input-edit-task-title" value={title} onChange={(e)=>setTitle(e.target.value)} />
                    <textarea data-testid="textarea-edit-task-description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
                    <select data-testid="input-edit-task-assignee" value={assignee?._id || assignee || ""} onChange={(e) => setAssignee(e.target.value)}>
                        <option value="">Unassigned</option>
                            {users.map((user) => (
                                <option key={user._id} value={user._id}>
                                    {user.name} ({user.email})
                                </option>
                    ))}</select>
                    <select data-testid="select-edit-task-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <button data-testid="button-save-task" onClick={handleSaveEdit}>save</button> <button data-testid="button-cancel-edit-task" onClick={cancelEdit}>cancel</button>
                </>) : 
            
                (<>
                    <h3 data-testid="task-detail-title">{task.title}</h3>
                    <p data-testid="task-detail-description">{task.description}</p>
                    <p data-testid="task-detail-assignee">Assignee: {task.assignee}</p>
                    <p data-testid="task-detail-priority" className="task-priority">Priority: {task.priority}</p>
                </>)}
            
            <h3>Comments: </h3>
            <ul>
                {(task.comments ?? []).map((comment)=>(
                    <li key={comment._id}>{comment.text}</li>
                ))}
            </ul>
            <button data-testid="button-add-comment" onClick={()=>{setShowCommentForm(true)}}>add comments</button>
            {showCommentForm && <div>
                    <textarea data-testid="textarea-task-comment" value={commentText} onChange={(e)=>{setCommentText(e.target.value)}} placeholder="Enter a comment"/>
                    <button data-testid="button-post-comment" onClick={handleAddComment}>post</button><button data-testid="button-cancel-comment" onClick={()=>{setShowCommentForm(false)}}>cancel</button>
                </div>}
            <p data-testid="task-status" className="task-status">Status: {task?.status}</p>
            <button data-testid="button-update-status" onClick={()=>setShowStatusDropdown(!showStatusDropdown)}>update status</button>
            {showStatusDropdown && 
                <div className="task-status-options">{statuses.map((status)=>{
                    return <button data-testid={`button-status-${status.toLowerCase().replaceAll(" ", "-")}`} key={status} onClick={()=>{setShowStatusDropdown(false); handleUpdateStatus(status);}}>{status}</button>
                })}</div>
            }
 
            <p>Created By: {task.createdBy}</p>
            <p>Created At: {task.createdAt}</p>

            <button data-testid="button-edit-task" onClick={startEditing}>edit task</button>
            

            <button data-testid="button-delete-task" onClick={handleDeleteTask}>DELETE task</button>
            
        </div>
        </div>
    )
}

export default TaskDetails