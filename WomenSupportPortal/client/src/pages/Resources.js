
import { useState } from 'react';
import ResourceCard from '../components/ResourceCard';

function Resources({ resources, searchResources, filterResources, sortResources }) {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [selectedResource, setSelectedResource] = useState(null);

    // Search Resources
    const handleSearch = () => {
        setSelectedResource(null);
        searchResources(search);
    };

    // Filter Resources
    const handleFilter = (value) => {
        setCategory(value);
        setSelectedResource(null);

        if (value === "") {
            searchResources("");
        }
        else {
            filterResources(value);
        }
    };

    // Show All Resources
    const showAllResources = () => {
        setSearch("");
        setCategory("");
        setSelectedResource(null);
        searchResources("");
    };

    return (
        <div className="resources-page">

            {/* Page Heading */}
            <div className="resources-header">
                <h1>Available Resources</h1>

                <p>
                    Explore useful information and support resources
                    for women.
                </p>
            </div>

            {/* Search Section */}
            <div className="search-area">

                <h3>Search Resources</h3>

                <div className="search-section">

                    <input
                        type="text"
                        placeholder="Search resource..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <button onClick={handleSearch}>
                        Search
                    </button>

                    <button onClick={showAllResources}>
                        Show All
                    </button>

                </div>

            </div>

            {/* Filter Section */}
            <div className="filter-area">

                <h3>Filter by Category</h3>

                <div className="filter-section">

                    <select
                        value={category}
                        onChange={(event) => handleFilter(event.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Women's Rights">Women's Rights</option>
                        <option value="Government Schemes">Government Schemes</option>
                        <option value="Helplines">Helplines</option>
                        <option value="Support Organizations">Support Organizations</option>
                    </select>

                    <button onClick={sortResources}>
                        Sort by ID
                    </button>

                </div>

            </div>

            {/* Available Resources */}
            <div className="available-resources">

                <h2>Available Resources</h2>

                <div className="resource-container">

                    {resources && resources.length > 0 ? (

                        resources.map((resource) => (

                            <ResourceCard
                                key={resource._id}
                                resource={resource}
                                onViewDetails={setSelectedResource}
                            />

                        ))

                    ) : (

                        <div className="no-resources">
                            <h3>No Resources Found</h3>
                            <p>
                                No resources are currently available.
                                Try another search or select Show All.
                            </p>
                        </div>

                    )}

                </div>

            </div>

            {/* Resource Details */}
            {selectedResource && (

                <div className="resource-details">

                    <h2>Resource Details</h2>

                    <h3>{selectedResource.title}</h3>

                    <p>Category: {selectedResource.category}</p>

                    <p>Description: {selectedResource.description}</p>

                    <p>
                        Contact Number: {selectedResource.contactNumber || "Not Available"}
                    </p>

                    <p>
                        Website: {selectedResource.websiteLink || "Not Available"}
                    </p>

                    <p>
                        Date Added: {selectedResource.dateAdded
                            ? new Date(selectedResource.dateAdded).toLocaleDateString()
                            : "Not Available"}
                    </p>

                    <button onClick={() => setSelectedResource(null)}>
                        Close Details
                    </button>

                </div>

            )}

        </div>
    );
}

export default Resources;
