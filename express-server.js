
require("dotenv").config();
const cors = require("cors");

const connectDB = require("./config/db");
const express = require("express");
const favoriteRoutes = require("./routes/favoriteRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();

app.use(express.json());
app.use(cors());

// Home route
app.get("/", (req, res) => {
    res.send("Hello! My Express server is working.");
});

// Connect favourite city routes
app.use("/favorites", favoriteRoutes);
app.use("/weather", weatherRoutes);

const PORT = process.env.PORT || 5002;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Express server running on port ${PORT}`);
    });
});
