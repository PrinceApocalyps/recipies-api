import express from "express";

const app = express()
const Port = 3000;

let recipes = [
  { id: 1, title: "Spaghetti Carbonara", cuisine: "Italian", minutes: 25, servings: 4, vegetarian: false },
  { id: 2, title: "Chana Masala", cuisine: "Indian", minutes: 35, servings: 4, vegetarian: true },
  { id: 3, title: "Fish Tacos", cuisine: "Mexican", minutes: 20, servings: 3, vegetarian: false },
  { id: 4, title: "Margherita Pizza", cuisine: "Italian", minutes: 40, servings: 2, vegetarian: true },
  { id: 5, title: "Pad Thai", cuisine: "Thai", minutes: 30, servings: 2, vegetarian: false },
];

let nextId = 6;

//middleware
app.use(express.json());
app.use((req, res, next) =>{
    console.log("a requiest came in");
    console.log(req.method, req.originalUrl)
    next();
})

function postCheck(req, res, next){

    const {title, cuisine} = req.body;

    if (!title || !cuisine) {
        return res.status(400).json({ message: "Title and Cuisine are required" });
    }

    next()

}

app.get("/api/recipies", (req, res)=>{
    res.json(recipes);
})

app.get("/api/recipies/:id", (req, res)=>{
    const recipe = recipes.find((recipe)=> recipe.id === Number(req.params.id));
    if(!recipe){
        return res.status(404).send("Not Found")
    }
    res.json(recipe)
})


app.post("/api/recipies", postCheck, (req, res, next) => {
    try {
        const { title, cuisine, minutes, servings, vegetarian } = req.body;

        const newRecipie = {
            id: recipes.length + 1,
            title,
            cuisine,
            minutes,
            servings,
            vegetarian
        };

        recipes.push(newRecipie);
        res.status(201).json(newRecipie);
    } catch (err) {
        next(err)
    }
    
});

app.patch("/api/books/:id", (req, res) => {
    const book = books.find((book) => book.id === Number(req.params.id));
    let update = Object.assign(book, req.body)
    res.status(200).json({update})

});

app.delete("/api/books/:id", (req, res) => {
    const book = books.find((book) => book.id === Number(req.params.id));
    
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const updatedBooks = books.filter((e)=> e !== book)
    books = updatedBooks
    res.json({message: "book Deleted"});
});

function exampleErrorHandler(err, req, res, next) {
  console.error(err);
  res.sendStatus(500);
}

app.use(exampleErrorHandler)

app.listen(Port, ()=>{
    console.log("Server running")
})