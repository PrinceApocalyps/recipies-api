import express from "express";

const router = express.Router();

let recipes = [
  { id: 1, title: "Spaghetti Carbonara", cuisine: "Italian", minutes: 25, servings: 4, vegetarian: false },
  { id: 2, title: "Chana Masala", cuisine: "Indian", minutes: 35, servings: 4, vegetarian: true },
  { id: 3, title: "Fish Tacos", cuisine: "Mexican", minutes: 20, servings: 3, vegetarian: false },
  { id: 4, title: "Margherita Pizza", cuisine: "Italian", minutes: 40, servings: 2, vegetarian: true },
  { id: 5, title: "Pad Thai", cuisine: "Thai", minutes: 30, servings: 2, vegetarian: false },
];

function postCheck(req, res, next) {
    const { title, cuisine } = req.body;
    if (!title || !cuisine) {
        return res.status(400).json({ message: "Title and Cuisine are required" });
    }
    next();
}

// Paths are relative to the mount point (/api) — drop the /api prefix
router.get("/", (req, res) => {
    res.json(recipes);
});

router.get("/:id", (req, res) => {
    const recipe = recipes.find((r) => r.id === Number(req.params.id));
    if (!recipe) return res.status(404).send("Not Found");
    res.json(recipe);
});

router.post("/", postCheck, (req, res, next) => {
    try {
        const { title, cuisine, minutes, servings, vegetarian } = req.body;
        const newRecipe = {
            id: nextId++,  // use nextId, not recipes.length + 1
            title,
            cuisine,
            minutes,
            servings,
            vegetarian
        };
        recipes.push(newRecipe);
        res.status(201).json(newRecipe);
    } catch (err) {
        next(err);
    }
});

let nextId = 6;

router.patch("/:id", (req, res) => {
    const recipe = recipes.find((r) => r.id === Number(req.params.id));
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    Object.assign(recipe, req.body);
    res.status(200).json(recipe);
});

router.delete("/:id", (req, res) => {
    const recipe = recipes.find((r) => r.id === Number(req.params.id));
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    recipes = recipes.filter((r) => r !== recipe);
    res.json({ message: "Recipe deleted" });
});

export default router;