const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

//1. all our app is going to use json
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//2. Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));

//3. Enable cors at the server side
const corsOption = {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE" , "PATCH"],
};

app.use(cors(corsOption));

//4. Create Admin database schema
const adminsSchema = new mongoose.Schema({
    "name": String,
    "email": String,
    "password": String,
    "role": String
});

//5. Create an Admin model
const Admin = mongoose.model("Admin", adminsSchema, "admins");

//6. Create Resource database schema
const resourcesSchema = new mongoose.Schema({
    "title": String,
    "category": String,
    "description": String,
    "contactNumber": String,
    "websiteLink": String,
    "dateAdded": {
        "type": Date,
        "default": Date.now
    }
});

//7. Create a Resource model
const Resource = mongoose.model("Resource", resourcesSchema);

//8. Handle the requests

// Health check
app.get("/", (req, res) => {
    res.send("Women Support and Awareness Portal");
});

//9. Admin Login  (http://localhost:5000/api/admin/login)
app.post("/api/admin/login", async (req, res) => {
    try {
        console.log("Login request:", req.body);

        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const result = await Admin.findOne({
            "email": email,
            "password": password
        });

        if (result) {
            res.status(200).json({
                message: "Login successful",
                admin: {
                    "name": result.name,
                    "email": result.email,
                    "role": result.role
                }
            });
        }
        else {
            res.status(401).json({
                message: "Invalid email or password"
            });
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//10. Add Resource (http://localhost:5000/api/resources)
app.post("/api/resources", async (req, res) => {
    const resource = new Resource(req.body);
    const result = await resource.save();

    res.status(201).json(result);
});

//11. Fetch all Resources (http://localhost:5000/api/resources)
app.get("/api/resources", async (req, res) => {
    const output = await Resource.find();
    res.send(output);
});

//12. Fetch Resource by ID (http://localhost:5000/api/resources/:id)
app.get("/api/resources/:id", async (req, res) => {
    const output = await Resource.findById(req.params.id);
    res.send(output);
});

//13. Delete Resource by ID (http://localhost:5000/api/resources/:id)
app.delete("/api/resources/:id", async (req, res) => {
    const result = await Resource.findByIdAndDelete(req.params.id);
    res.send("Resource deleted successfully");
});

//14. Update Resource by ID (http://localhost:5000/api/resources/:id)
app.put("/api/resources/:id", async (req, res) => {
    const result = await Resource.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.send("Resource updated successfully");
});

//15. Search Resources (http://localhost:5000/api/resourcesSearch?search=Women)
app.get("/api/resourcesSearch", async (req, res) => {
    const result = await Resource.find({
        "title": { $regex: req.query.search, $options: "i" }
    });

    res.send(result);
});

//16. Filter Resources by Category (http://localhost:5000/api/resourcesByCategory?category=Helplines)
app.get("/api/resourcesByCategory", async (req, res) => {
    const result = await Resource.find({
        "category": req.query.category
    });

    res.send(result);
});

//17. Update Resource by ID using PATCH method (http://localhost:5000/api/resources/:id)

app.patch("/api/resources/:id", async (req, res) => {
    const result = await Resource.findByIdAndUpdate(
        req.params.id,
        {
            $set: req.body
        },
        {
            new: true
        }
    );

    res.send("Resource updated successfully using PATCH method");
});

// 18. Resource Statistics (http://localhost:5000/api/resourcesStatistics)

app.get("/api/resourcesStatistics", async (req, res) => {
    const result = await Resource.aggregate([
        {
            $group: {
                _id: "$category",
                totalResources: { $sum: 1 }
            }
        }
    ]);

    res.send(result);
});

// 19. Sort Resources by ID (http://localhost:5000/api/resourcesSort?sort=1)

app.get("/api/resourcesSort", async (req, res) => {
    const result = await Resource.find().sort({
        _id: 1
    });

    res.send(result);
});

