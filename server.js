const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MySQL Connection
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Test database connection
app.get("/api/test", async (req, res) => {
    try {
        await db.query("SELECT 1");
        res.send("MySQL Connected Successfully!");
    } catch (error) {
        res.status(500).send("Database Connection Failed");
    }
});

// Generate random quote and save it
app.get("/api/quote", async (req, res) => {
    try {
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Quote API request failed");
        }

        const data = await response.json();

        await db.query(
            "INSERT INTO quotes (quote, author) VALUES (?, ?)",
            [data.quote, data.author]
        );

        res.json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to generate quote"
        });
    }
});

// Display quote history
app.get("/api/history", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM quotes ORDER BY id DESC"
        );

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch history"
        });
    }
});

// Delete quote history
app.delete("/api/history", async (req, res) => {
    try {
        await db.query("DELETE FROM quotes");

        res.json({
            message: "Quote history deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete history"
        });
    }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
