const express = require("express");
const mysql = require("mysql2");
const db = require("./db");

const app = express();

db.query("SELECT 1 + 1 AS result", (err, results) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(results);
});
app.get("/", (req, res) => {
    res.send("Express Connected with MySQL");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});