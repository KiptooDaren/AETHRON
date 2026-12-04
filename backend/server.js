
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./database");
const authRoutes = require("./routes/auth");
const authenticateToken = require("./middleware/auth");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/api", (req, res) => {
    res.json({
        company: "AETHRON",
        message: "Welcome to the future.",
        status: "Online"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        server: "AETHRON Backend",
        uptime: process.uptime()
    });
});
// Protected profile endpoint
app.get("/api/profile", authenticateToken, (req, res) => {
    const user = db.prepare(
        "SELECT id, name, email, created_at FROM users WHERE id = ?"
    ).get(req.user.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found."
        });
    }

    res.json({
        message: "Welcome to your AETHRON account!",
        user
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`AETHRON server running on port ${PORT}`);
});


