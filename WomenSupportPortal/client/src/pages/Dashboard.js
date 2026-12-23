
import { useNavigate } from 'react-router-dom';

function Dashboard({ resources, stats, deleteResource, admin, logout }) {

    const navigate = useNavigate();

    const showAddResource = () => {
        navigate("/addresource");
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (confirmDelete) {
            try {
                await deleteResource(id);
                alert("Resource deleted successfully");
            }
            catch (error) {
                console.log(error);
                alert("Unable to delete resource");
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="dashboard">

            <h1>Women Support and Awareness Portal</h1>

            <h2>Admin Dashboard</h2>

            <p className="welcome-text">
                Welcome, {admin ? admin.name : "Admin"}!
            </p>

            {/* Resource Summary */}
            <div className="dashboard-stats">

                <h3>Resource Summary</h3>

                <div className="stats-container">

                    <div className="stat-item">
                        <p>Total Resources: {resources.length}</p>
                    </div>

                    {stats.map((item, index) => (
                        <div className="stat-item" key={index}>
                            <p>
                                {item._id}: {item.totalResources}
                            </p>
                        </div>
                    ))}

                </div>

            </div>

            {/* Dashboard Actions */}
            <div className="dashboard-actions">

                <button onClick={showAddResource} className="add-button">
                    + Add Resource
                </button>

                <button onClick={handleLogout} className="logout-button">
                    Logout
                </button>

            </div>

            {/* Manage Resources */}
            <h3>Manage Resources</h3>

            <div className="table-container">

                <table className="resource-table">

                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {resources.map((resource) => (

                            <tr key={resource._id}>

                                <td>{resource.title}</td>

                                <td>{resource.category}</td>

                                <td>{resource.description}</td>

                                <td>
                                    <div className="action-buttons">

                                        <button
                                            className="edit-button"
                                            onClick={() => navigate("/editresource/" + resource._id)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(resource._id)}
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Dashboard;
