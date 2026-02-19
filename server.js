const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/hotelDB")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

// User schema
const UserSchema = new mongoose.Schema({
    username: String,
    password: String
});

const User = mongoose.model("User", UserSchema);

// Register
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const user = new User({ username, password });
    await user.save();

    res.send({ message: "User registered" });
});

// Login
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if (user) {
        res.send({ success: true });
    } else {
        res.send({ success: false });
    }
});

// Test route
app.get("/create-user", async (req, res) => {
    await User.create({ username: "netra", password: "1234" });
    res.send("User created");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

app.use(express.static('public'));
app.use(express.json());

app.post('/book', (req, res) => {
  const { name, room } = req.body;

  console.log("Booking Received:", name, room);

  res.send("Booking Successful ✅");
});


