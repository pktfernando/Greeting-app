const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let username = "";

// POST request (receive name)
app.post("/submit", (req, res) => {
    username = req.body.name;

    // redirect using GET
    res.redirect("/greeting");
});

// GET request (display name)
app.get("/greeting", (req, res) => {
    res.send(`<h1>Hello, ${username}!</h1>
              <a href="/">Go Back</a>`);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});