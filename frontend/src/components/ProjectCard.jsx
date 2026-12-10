import { useNavigate } from "react-router-dom";

function ProjectCard({project}){
    const navigate = useNavigate();

    return (
        <div data-testid={`project-card`} className="project-card" onClick={()=>{navigate(`/project/${project._id}`)}}>
            <h3 data-testid="project-name">{project.name}</h3>
            <p data-testid="project-description">{project.description}</p>

        </div>
    )
}

export default ProjectCard;