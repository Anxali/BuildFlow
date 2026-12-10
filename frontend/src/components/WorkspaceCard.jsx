import { useNavigate } from "react-router-dom";

function WorkspaceCard({workspace}){

    const navigate = useNavigate();

    return (
        <> 
        <div data-testid="workspace-card" className="workspace-card">
            <div data-testid={`workspace-card-${workspace._id}`} className="workspace-card-content" onClick={()=>{navigate(`/workspace/${workspace._id}`)}}>
                <h3 data-testid="workspace-name">{workspace.name}</h3>
                <p data-testid="workspace-description">{workspace.description}</p>
            </div>
        </div>
        </>
    );
}

export default WorkspaceCard;