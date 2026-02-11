const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT || 5001;

app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.get("/othman", (req, res) => {
    res.send("Hello Othman!");
})

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});