const mongoose = require("mongoose");

// Define the structure of a favourite city
const favoriteSchema = new mongoose.Schema({
    city: {
        type: String,
        required: true
    },

    country: {
        type: String,
        required: true
    }
});

// Create the model
const Favorite = mongoose.model("Favorite", favoriteSchema);

module.exports = Favorite;