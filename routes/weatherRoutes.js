const express = require("express");
const router = express.Router();

// GET weather by city
router.get("/", async (req, res) => {
    try {
        const city = req.query.city;

        if (!city) {
            return res.status(400).json({
                message: "Please provide a city name"
            });
        }

        // Find city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            return res.status(404).json({
                message: "City not found"
            });
        }

        const location = geoData.results[0];

        // Fetch weather using coordinates
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        res.status(200).json({
            city: location.name,
            country: location.country,
            current: weatherData.current,
            daily: weatherData.daily
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch weather data"
        });
    }
});

module.exports = router;