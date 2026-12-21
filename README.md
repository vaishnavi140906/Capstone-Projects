Women Support and Awareness Portal

1. Project Overview

The Women Support and Awareness Portal is a MERN stack web application developed to provide information and awareness about women's rights, government schemes, helplines, and support organizations.

The application provides a centralized platform where users can browse, search, filter, and view information about various support resources. It also includes an admin dashboard that allows administrators to manage resources efficiently.

2. Objectives

- To create awareness about women's rights and support services.
- To provide information about government welfare schemes.
- To make important helpline details easily accessible.
- To help users find relevant support organizations.
- To provide an admin interface for managing resources.
- To organize useful information in a centralized platform.

3. Technologies Used

Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Axios
- React Router DOM
  
Backend
- Node.js
- Express.js

Database
- MongoDB
- Mongoose

Development Tools
- Visual Studio Code
- MongoDB Compass
- Postman
- Git and GitHub

4. Application Features

4.1 User Features

- View the home page.
- Browse available support resources.
- Search resources by title.
- Filter resources by category.
- Sort resources by ID.
- View detailed resource information.
- Access information about women's rights.
- Explore government schemes.
- Find important helplines.
- View support organization details.

4.2 Admin Features

- Admin login and logout.
- View the admin dashboard.
- View total resource count.
- View resource statistics based on categories.
- Add new resources.
- View all available resources.
- Edit existing resources.
- Delete resources.
- Manage resource information.

5. Project Structure

```text
WomenSupportPortal/
│
├── client/
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── ResourceCard.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Resources.js
│   │   │   ├── AddResource.js
│   │   │   └── EditResource.js
│   │   │
│   │   ├── services/
│   │   │   └── service.js
│   │   │
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── index.js
│   │
│   ├── package.json
│   └── package-lock.json
│
├── server/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
└── README.md
```

6. Database Structure

The application uses MongoDB as its database and Mongoose for schema definition and database operations.

Two collections are used in the application.

6.1 Admin Collection

| Field | Description |
|---|---|
| name | Name of the administrator |
| email | Admin email address |
| password | Admin password |
| role | Admin role |

6.2 Resource Collection

| Field | Description |
|---|---|
| title | Title of the resource |
| category | Category of the resource |
| description | Description of the resource |
| contactNumber | Contact number of the resource |
| websiteLink | Website URL of the resource |
| dateAdded | Date when the resource was added |

Resource Categories

- Legal Support (Women's Rights)
- Government Schemes
- Helplines
- Support Organizations

7. Frontend Modules

7.1 Home Page
Displays the introduction and purpose of the Women Support and Awareness Portal.

7.2 Resources Page
Displays available resources and provides search, category filtering, sorting, and resource details.

7.3 Admin Login Page
Allows the administrator to log in using email and password.

7.4 Admin Dashboard
Displays resource summaries, category statistics, and resource management options.

7.5 Add Resource Page
Allows the administrator to enter and save new resource details.

7.6 Edit Resource Page
Allows the administrator to retrieve and update existing resource information.

8. Backend API Endpoints

The backend is developed using Node.js and Express.js. It supports five HTTP methods: GET, POST, PUT, DELETE, and PATCH to perform database operations.

8.1 POST Method

Used to insert new data into the database and perform admin login.

| Endpoint | Description |
|---|---|
| `POST /api/admin/login` | Authenticate admin login |
| `POST /api/resources` | Add a new resource |

8.2 GET Method

Used to retrieve information from the database.

| Endpoint | Description |
|---|---|
| `GET /api/resources` | Fetch all resources |
| `GET /api/resources/:id` | Fetch a resource by ID |
| `GET /api/resourcesSearch?search=value` | Search resources by title |
| `GET /api/resourcesByCategory?category=value` | Filter resources by category |
| `GET /api/resourcesStatistics` | Retrieve resource statistics based on category |
| `GET /api/resourcesSort` | Sort resources by ID |

8.3 PUT Method

Used to update an existing resource by ID.

| Endpoint | Description |
|---|---|
| `PUT /api/resources/:id` | Update a resource by ID using PUT |

8.4 DELETE Method

Used to remove an existing resource from the database.

| Endpoint | Description |
|---|---|
| `DELETE /api/resources/:id` | Delete a resource by ID |

8.5 PATCH Method

Used to update specific fields of an existing resource.

| Endpoint | Description |
|---|---|
| `PATCH /api/resources/:id` | Update a resource by ID using PATCH |

8.6 Summary of HTTP Methods

| HTTP Method | Operation |
|---|---|
| GET | Retrieve resources |
| POST | Add resources and perform admin login |
| PUT | Update a resource |
| DELETE | Delete a resource |
| PATCH | Partially update a resource |

9. Installation and Setup

Prerequisites

Make sure the following software is installed:

- Node.js
- npm (Node Package Manager)
- MongoDB
- Visual Studio Code

Step 1: Clone the Repository

```bash
git clone https://github.com/vaishnavi140906/Capstone-Projects.git
```

Step 2: Navigate to the Project Folder

```bash
cd Capstone-Projects/WomenSupportPortal
```

Step 3: Start the Backend

Navigate to the server folder:

```bash
cd server
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file inside the server folder and configure the MongoDB connection:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
```

Start the backend server:

```bash
node server.js
```

The backend server runs at:

`http://localhost:5000`

Step 4: Start the Frontend

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install the frontend dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

The frontend application runs at:

`http://localhost:3000`

10. Frontend and Backend Integration

The frontend communicates with the backend using Axios.

The backend provides REST API endpoints to perform operations such as adding, retrieving, searching, filtering, updating, and deleting resources.

React Router DOM is used for navigation between the different application pages.

MongoDB stores administrator and resource information.

11. Expected Outcome

The Women Support and Awareness Portal provides a centralized platform where users can access useful information about women's rights, government schemes, helplines, and support organizations.

The admin dashboard provides resource management functionality, making it easier to add, view, update, and delete information.

The application aims to improve awareness and make important support information more accessible.

12. Future Enhancements

- Implement secure authentication and authorization.
- Add user registration and personalized accounts.
- Introduce regional language support.
- Improve resource verification and management.
- Enhance accessibility and user experience.
- Add more categories and support resources.
