const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

const PORT = 5050;
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const MONGO_URL = process.env.MONGO_URL || "mongodb://admin:qwerty@localhost:27018/?authSource=admin";
const client = new MongoClient(MONGO_URL);

async function getUsersCollection() {
    await client.connect();
    return client.db("apnacollege-db").collection("users");
}

//GET all users
app.get("/getUsers", async (req, res) => {
    try {
        const users = await getUsersCollection();
        console.log("Connected successfully to server");
        const data = await users.find({}).toArray();
        res.send(data);
    } catch (err) {
        console.error("Failed to fetch users:", err);
        res.status(500).send({ error: "Failed to fetch users" });
    }
});

//POST new user
app.post("/addUser", async (req, res) => {
    try {
        const userObj = req.body;
        console.log(userObj);
        const users = await getUsersCollection();
        console.log("Connected successfully to server");
        const data = await users.insertOne(userObj);
        console.log(data);
        console.log("data inserted in DB");
        res.status(201).send({ message: "User added successfully", insertedId: data.insertedId });
    } catch (err) {
        console.error("Failed to add user:", err);
        res.status(500).send({ error: "Failed to add user" });
    }
});


app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});