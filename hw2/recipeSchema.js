mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
    recipeName: String,
    preptime: Number,
    ingredients: [
        {
            name: String,
            quantity: String,
        }
    ],
    method: {
        firstStep: String,
        secondStep: String,
        thirdStep: String,
        fourthStep: String,
        fifthStep: String,
    },
});

module.exports = mongoose.model("Recipe", recipeSchema, "recipes");