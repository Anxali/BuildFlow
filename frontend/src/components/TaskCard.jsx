import { useNavigate } from "react-router-dom";

function TaskCard({task}){
    const navigate = useNavigate();

    return (
        <div data-testid={`task-card-${task._id}`} className="task-card" onClick={()=>navigate(`/task/${task._id}`)}>
            <h3 data-testid="task-title">{task.title}</h3>
            <p data-testid="task-description">{task.description}</p>
        </div>
    )

}

export default TaskCard;