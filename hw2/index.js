const mongoose = require("mongoose");

// const Book = require("./bookSchema");
// const Car = require("./carSchema");
const Recipe = require("./recipeSchema");

const URI = "mongodb+srv://EmaHoppy:HoppyArgentina@cluster0.g8aqjap.mongodb.net/lesson1?retryWrites=true&w=majority&appName=Cluster0";

const connectDb = () => {
    try {
        mongoose.connect(URI);
        console.log("Connected!");
    } catch (err) {
        console.log(err);
    }
};

connectDb();

// Books
const mainBooks = async () => {
    // *** Create ***
    // const newBook = new Book({
    //     title: "The Hitchhiker's Guide to The Galaxy",
    //     description: "The misadventures of the last surviving Earthling",
    //     genre: "Comedy Sci-Fi",
    //     author: "Douglas Adams",
    //     publicationYear: 1979,
    //     pageCount: 224,
    //     rating: 3.8,
    //     isRead: true,
    // });

    // await newBook.save();
    // console.log("New book created:", newBook);

    // *** Read ***
    // const findAllBooks = await Book.find();
    // console.log("All books:", findAllBooks);

    // const findHighlyRatedBooks = await Book.find( { $and: [{rating: { $gte: 4.0}}, {rating: {$lte: 5.0 }}] });
    // console.log("Highly rated books:", findHighlyRatedBooks);

    // const findBooksByPagesOrYear = await Book.find( {$or: [{ pageCount: {$lt: 200 }}, {publicationYear: {$lt: 1940 }}]});
    // console.log("Books with either fewer than 200 pages or published before the year 1940:", findBooksByPagesOrYear);

    // const findUnreadShortBooks = await Book.find( {$nor: [{isRead: true}, {pageCount: {$gt: 250}}]} );
    // console.log("Unread books with fewer than 250 pages:", findUnreadShortBooks);

    // const findDouglasAdams = await Book.findOne( {author: "Douglas Adams"} );
    // console.log("Douglas Adams's book:", findDouglasAdams);

    // // *** Update ***
    // const updateBookRating = await Book.updateOne( {$and: [{author: "Nick Hornby"}, {genre: "Biography"}]}, {$set: {rating: 4.1}} );
    // console.log("Updated rating for Nick Hornby's biography:", updateBookRating);

    // const find31Songs = await Book.findOne( { title: "31 Songs"} );
    // console.log("31 Songs found:", find31Songs);

    // // *** Delete ***
    // const removeDouglasAdams = await Book.deleteOne({  _id: findDouglasAdams._id});
    // console.log("Douglas Adams's book removed:", removeDouglasAdams);

    // const allCurrentBooks = await Book.find();
    // console.log("All current books:", allCurrentBooks);
};

// mainBooks();

// -------------------------------------------------------------------------------------------
// Cars
const mainCars = async () => {
    // *** Create ***
    // const newCar = new Car({
    //     "make": "Volkswagen",
    //     "model": "Passat",
    //     "bodyStyle": "sedan",
    //     "color": "black",
    //     "transmission":"manual",
    //     "fuelType": "Diesel",
    //     "productionYear": 2020,
    //     "rentalPrice": 100,
    //     "isAvailable": true,
    // });

    // await newCar.save();
    // console.log("New car created:", newCar);

    // *** Read ***
    // const findAllCars = await Car.find();
    // console.log("All cars:", findAllCars);

    // const find3NewestAvailableCars = await Car.find({isAvailable: true}).sort({productionYear: -1}).limit(3);
    // console.log("Three Newest Available Cars:", find3NewestAvailableCars);

    // const findRedCheaperCars = await Car.find({$and: [{color: "red"}, {rentalPrice: {$lt: 80}}]});
    // console.log("Red Cheaper Cars:", findRedCheaperCars);

    // const find2YearOldCars = await Car.find({productionYear: {$in: [2023, 2024]}});
    // console.log("Two-year-old Cars:", find2YearOldCars);

    // const findManualDieselCars = await Car.find({$nor: [{transmission: "automatic"}, {fuelType: "Gasoline"}]});
    // console.log("Manual Diesel Cars:", findManualDieselCars);

    // const filterSpecificMakes = await Car.find({make: {$nin: ["Dacia", "Ford", "Fiat"]}});
    // console.log("Cars that are not of Dacia, Ford or Fiat make:", filterSpecificMakes);

    // *** Update ***
    // const updateAvailabilityOfVWSedan = await Car.updateOne({$and: [{make: "Volkswagen"}, {bodyStyle: "sedan"}]}, {$set: {isAvailable: false}});
    // console.log("VW sedan's availability updated:", updateAvailabilityOfVWSedan);

    // const findPassat = await Car.findOne({model: "Passat"});
    // console.log("Passat found:", findPassat);

    // *** Delete ***
    // const deleteOlderCars = await Car.deleteMany({productionYear: {$nin: [2021, 2022, 2023,2024]}});
    // console.log("Cars older than 2021 deleted:", deleteOlderCars);

    // const listCurrentCars = await Car.find();
    // console.log("Current cars listed:", listCurrentCars);
};

// mainCars();

// ------------------------------------------------------------------------------------------
// Recipes
const mainRecipes = async () => {
    // *** Create ***
    // const newRecipe = new Recipe({
    //     recipeName: "Country Salad",
    //     preptime: 35,
    //     ingredients: [
    //         { name: "eggs", quantity: "6" },
    //         { name: "spring onions", quantity: "3" },
    //         { name: "freshly-ground black pepper", quantity: "10 turns" },
    //         { name: "salt", quantity: "a pinch" },
    //         { name: "balsamic vinegar", quantity: "a splash" },
    //         { name: "olive oil", quantity: "a drizzle" }
    //     ],
    //     method: {
    //         firstStep: "Cut hard boiled eggs in wedges and place them in a bowl.",
    //         secondStep: "Chop the spring onions and add them onto the top of the eggs.",
    //         thirdStep: "Season with salt and freshly-ground black pepper and pour some olive oil and balsamic vinegar.",
    //         fourthStep: "Stir gently to coat the egg wedges in the salad dressing.",
    //     },
    // });

    // await newRecipe.save();
    // console.log("New recipe created:", newRecipe);
    // // Note: _ids on ingredients created as well!

    // *** Read ***
    function cleanRecipe(doc) {
        return {
            _id: doc._id,
            recipeName: doc.recipeName,
            preptime: doc.preptime,
            ingredients: doc.ingredients,
            method: doc.method,
        }
    }

    // const findQuickGarlickyRecipes = await Recipe.find({ $and: [{ preptime: { $lte: 20 } }, { "ingredients.name": "garlic" }] });
    // console.log("Quick garlicky recipes:", JSON.stringify(findQuickGarlickyRecipes.map(cleanRecipe), null, 2));

    // const findOilDrizzleRecipes = await Recipe.find({$and: [{"ingredients.name": "olive oil"}, {"ingredients.quantity": "a drizzle"}]});
    // console.log("Recipes with a drizzle of olive oil:", JSON.stringify(findOilDrizzleRecipes.map(cleanRecipe), null, 2));

    // const findQuickOrParsleyRecipes = await Recipe.find({$or: [{preptime: {$lte: 20}}, {"ingredients.name": "parsley"}]});
    // console.log("Quick or parsley recipes:", JSON.stringify(findQuickOrParsleyRecipes.map(cleanRecipe), null, 2));

    // const findWalnutFreeRecipes = await Recipe.find({"ingredients.name": {$nin: ["walnuts"]}});
    // console.log("Walnut-free recipes:", JSON.stringify(findWalnutFreeRecipes.map(cleanRecipe), null, 2));

    // const findNoOilDrizzleRecipes = await Recipe.find({$and: [{"ingredients.name": "olive oil"}, {"ingredients.quantity": {$ne: "a drizzle"}}]});
    // console.log("Recipes that do not use a drizzle of olive oil:", JSON.stringify(findNoOilDrizzleRecipes.map(cleanRecipe), null, 2));

    // *** Update ***
    // const addOreganoToPanzanella = await Recipe.updateOne({recipeName: "Panzanella Salad"}, {$push: {ingredients: {name: "oregano", quantity: "a pinch"}}});
    // console.log("Oregano added to Panzanella:", addOreganoToPanzanella);

    // const findPanzanella = await Recipe.findOne({recipeName: "Panzanella Salad"});
    // console.log("Panzanella Salad found:", JSON.stringify(cleanRecipe(findPanzanella), null, 2));

    // const increasePreptime = await Recipe.updateMany({preptime: 15}, {$inc: {preptime: 5}});
    // console.log("Preptime increased:", increasePreptime);

    // const findAllRecipes = await Recipe.find();
    // console.log("All recipes:", JSON.stringify(findAllRecipes.map(cleanRecipe), null, 2));
    // Note: Summer Salad gets modified (from 15' to 20')

    // Bonus: restore to initial state
    // const removeOreganoFromPanzanella = await Recipe.updateOne({recipeName: "Panzanella Salad"}, {$pull: {ingredients: {name: "oregano", quantity: "a pinch"}}});
    // console.log("Oregano removed form Panzanella:", removeOreganoFromPanzanella);

    // const restoredPanzanella = await Recipe.findOne({recipeName: "Panzanella Salad"});
    // console.log("Original Panzanella version:", JSON.stringify(cleanRecipe(restoredPanzanella), null, 2));

    // const restorePreptime = await Recipe.updateOne({recipeName: "Summer Salad"}, {$inc: {preptime: -5}});
    // console.log("Restored preptime for Summer Salad", restorePreptime);

    // const restoredSummer = await Recipe.findOne({recipeName: "Summer Salad"});
    // console.log("Original Summer Salad recipe:", JSON.stringify(cleanRecipe(restoredSummer), null, 2));

    // *** Delete ***

    // const removeEggRecipes = await Recipe.deleteOne({"ingredients.name": "eggs"});
    // console.log("Recipes with eggs removed:", removeEggRecipes);

    // const currentRecipes = await Recipe.find();
    // console.log("Current recipes:", JSON.stringify(currentRecipes.map(cleanRecipe), null, 2));
};

mainRecipes();