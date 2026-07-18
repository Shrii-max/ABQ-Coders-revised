const { predictPrice } = require("../services/ai.services");

const getPredictedPrice = async (req, res) => {
  try {
    const { BrandName, Category, MRP } = req.body;

    const predictedPrice = await predictPrice({
      BrandName,
      Category,
      MRP,
    });

    res.json({
      success: true,
      predictedPrice,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
  success: false,
  message: "Prediction Failed",
  error: err.toString()
});
  }
};

module.exports = {
  getPredictedPrice,
};