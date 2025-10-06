const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
    make: String,
    model: String,
    bodyStyle: String,
    color: String,
    transmission: String,
    fuelType: String,
    productionYear: Number,
    rentalPrice: Number,
    isAvailable: Boolean,
});

module.exports = mongoose.model("Car", carSchema, "cars");