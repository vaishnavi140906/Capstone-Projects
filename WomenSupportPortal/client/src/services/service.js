
import axios from "axios";

const API_URL = "http://localhost:5000";

// Check Server Status
export const checkStatus = async () => {
    return axios.get(API_URL);
};

// Admin Login
export const adminLogin = (admin) => {
    return axios.post(API_URL + "/api/admin/login", admin);
};

// Add Resource
export const addResourceToDB = (newResource) => {
    return axios.post(API_URL + "/api/resources", newResource);
};

// Fetch All Resources
export const fetchAllResources = () => {
    return axios.get(API_URL + "/api/resources");
};

// Fetch Resource by ID
export const fetchResourceByID = (id) => {
    return axios.get(API_URL + "/api/resources/" + id);
};

// Delete Resource
export const deleteResourceFromDB = (id) => {
    return axios.delete(API_URL + "/api/resources/" + id);
};

// Update Resource
export const updateResourceInDB = (id, updatedResource) => {
    return axios.put(API_URL + "/api/resources/" + id, updatedResource);
};

// Search Resources
export const searchResources = (search) => {
    return axios.get(API_URL + "/api/resourcesSearch?search=" + search);
};

// Filter Resources by Category
export const filterResourcesByCategory = (category) => {
    return axios.get(API_URL + "/api/resourcesByCategory?category=" + category);
};

// Resource Statistics
export const fetchResourceStats = () => {
    return axios.get(API_URL + "/api/resourcesStatistics");
};

// Sort Resources
export const sortResources = () => {
    return axios.get(API_URL + "/api/resourcesSort");
};
