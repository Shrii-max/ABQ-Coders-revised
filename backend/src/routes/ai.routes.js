const express = require("express")

const { getPredictedPrice } = require("../controllers/ai.controller.js");

const router = express.Router();

// route to predict the price 
router.post("/predict-price", getPredictedPrice);

module.exports = router