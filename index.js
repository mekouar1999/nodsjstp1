const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDb = require('./connectDb/connectDb');
dotenv.config();
const path = require('path')
const port = process.env.PORT || 5001;

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"))
})// Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, "frontend")))  

// Routes
app.use('/api/auth', require('./routes/authRoutes'));

app.get("/othman", (req, res) => {
    res.send("Hello Othman!");
})

connectDb();

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});