const express = require("express");
const cors = require("cors"); // 1. Must require cors
const path = require("path");
const sortRoutes = require("./routes/sortRoutes");

const app = express();

app.use(cors());             // 2. Must use cors BEFORE routes
app.use(express.json());     // 3. Must use json parser
app.use(express.static(path.join(__dirname, "../Frontend"))); // Serve frontend files

// Root route - serve index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../Frontend/index.html"));
});

app.use("/sort", sortRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:5000`));