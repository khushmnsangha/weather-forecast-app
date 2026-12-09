const express = require("express");
const {
    createFavorite,
    getFavorites,
    deleteFavorite,
    updateFavorite,
    patchFavorite
} = require("../controllers/favoriteController");

const router = express.Router();

// POST - Create a favourite city
router.post("/", createFavorite);

// GET - Fetch all favourite cities
router.get("/", getFavorites);

// DELETE - Delete a favourite city
router.delete("/:id", deleteFavorite);

// PUT - Replace a favourite city
router.put("/:id", updateFavorite);

// PATCH - Update selected fields
router.patch("/:id", patchFavorite);

module.exports = router;