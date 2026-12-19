
import './App.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from "react";

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Resources from './pages/Resources';
import AddResource from './pages/AddResource';
import EditResource from './pages/EditResource';

import {
    checkStatus,
    adminLogin,
    addResourceToDB,
    fetchAllResources,
    fetchResourceByID,
    deleteResourceFromDB,
    updateResourceInDB,
    searchResources,
    filterResourcesByCategory,
    fetchResourceStats,
    sortResources
} from './services/service';

function App() {

    const [resources, setResources] = useState([]);
    const [stats, setStats] = useState([]);
    const [admin, setAdmin] = useState(null);

    // Load data when the application starts
    useEffect(() => {
        doCheckServerStatus();
        doLoadResources();
        doLoadStats();
    }, []);

    // Check Server Status
    const doCheckServerStatus = async () => {
        const result = await checkStatus();
        console.log(result.data);
    };

    // Fetch All Resources
    const doLoadResources = async () => {
        const result = await fetchAllResources();
        setResources(result.data);
    };

    // Fetch Resource Statistics
    const doLoadStats = async () => {
        const result = await fetchResourceStats();
        setStats(result.data);
    };

    // Admin Login
    const doAdminLogin = async (adminDetails) => {
        const result = await adminLogin(adminDetails);
        setAdmin(result.data.admin);
        return result.data;
    };

    // Add Resource
    const addResource = async (newResource) => {
        const result = await addResourceToDB(newResource);

        setResources([...resources, result.data]);
        doLoadStats();

        return result.data;
    };

    // Delete Resource
    const deleteResource = async (id) => {
        await deleteResourceFromDB(id);

        const updatedResources = resources.filter(
            resource => resource._id !== id
        );

        setResources(updatedResources);
        doLoadStats();
    };

    // Update Resource
    const updateResource = async (id, updatedResource) => {
        const result = await updateResourceInDB(id, updatedResource);

        await doLoadResources();
        doLoadStats();

        return result.data;
    };

    // Search Resources
    const doSearchResources = async (search) => {
        const result = await searchResources(search);
        setResources(result.data);
    };

    // Filter Resources by Category
    const doFilterResources = async (category) => {
        const result = await filterResourcesByCategory(category);
        setResources(result.data);
    };

    // Sort Resources
    const doSortResources = async () => {
        const result = await sortResources();
        setResources(result.data);
    };

    // Admin Logout
    const doLogout = () => {
        setAdmin(null);
    };

    return (
        <div className="App">

            <BrowserRouter>

                <Navbar />

                <Routes>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/resources"
                        element={
                            <Resources
                                resources={resources}
                                searchResources={doSearchResources}
                                filterResources={doFilterResources}
                                sortResources={doSortResources}
                            />
                        }
                    />

                    <Route
                        path="/login"
                        element={
                            <Login
                                onLogin={doAdminLogin}
                            />
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <Dashboard
                                resources={resources}
                                stats={stats}
                                deleteResource={deleteResource}
                                admin={admin}
                                logout={doLogout}
                            />
                        }
                    />

                    <Route
                        path="/addresource"
                        element={
                            <AddResource
                                addResource={addResource}
                            />
                        }
                    />

                    <Route
                        path="/editresource/:id"
                        element={
                            <EditResource
                                 fetchResourceByID={fetchResourceByID}
                                 updateResource={updateResource}
                            />
                        }
                    />

                </Routes>

                <Footer />

            </BrowserRouter>

        </div>
    );
}

export default App;
