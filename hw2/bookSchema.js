const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: String,
    description: String,
    genre: String,
    author: String,
    publicationYear: Number,
    pageCount: Number,
    rating: Number,
    isRead: Boolean,
});

module.exports = mongoose.model("Book", bookSchema, "books");