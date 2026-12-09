
const Favorite = require("../models/Favorite");


// Create a favourite city
const createFavorite = async (req, res) => {
    try {
        const city = req.body.city;
        const country = req.body.country;

        // Validate city
        if (typeof city !== "string" || city.trim() === "") {
            return res.status(400).send("Valid city name is required");
        }

        // Validate country
        if (typeof country !== "string" || country.trim() === "") {
            return res.status(400).send("Valid country name is required");
        }

        // Save city in MongoDB
        const newFavorite = await Favorite.create({
            city: city.trim(),
            country: country.trim()
        });

        res.status(201).json(newFavorite);

    } catch (error) {
        res.status(500).send("Failed to save favourite city");
    }
};
// Get all favourite cities
const getFavorites = async (req, res) => {
    try {
        const favorites = await Favorite.find();

        res.status(200).json(favorites);

    } catch (error) {
        res.status(500).send("Failed to fetch favourite cities");
    }
};

// Delete a favourite city
const deleteFavorite = async (req, res) => {
    try {
        const deletedFavorite = await Favorite.findByIdAndDelete(req.params.id);

        if (!deletedFavorite) {
            return res.status(404).send("Favourite city not found");
        }

        res.status(200).json(deletedFavorite);
    } catch (error) {
        res.status(500).send("Failed to delete favourite city");
    }
};

// Replace a favourite city
const updateFavorite = async (req, res) => {
    try {
        const updatedFavorite = await Favorite.findByIdAndUpdate(
            req.params.id,
            {
                city: req.body.city,
                country: req.body.country
            },
            { new: true, runValidators: true }
        );

        if (!updatedFavorite) {
            return res.status(404).send("Favourite city not found");
        }

        res.status(200).json(updatedFavorite);
    } catch (error) {
        res.status(500).send("Failed to update favourite city");
    }
};

// Update selected fields
const patchFavorite = async (req, res) => {
    try {
        const updatedFavorite = await Favorite.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedFavorite) {
            return res.status(404).send("Favourite city not found");
        }

        res.status(200).json(updatedFavorite);
    } catch (error) {
        res.status(500).send("Failed to update favourite city");
    }
};
// Export the controller
module.exports = {
    createFavorite,
    getFavorites,
    deleteFavorite,
    updateFavorite,
    patchFavorite
};
