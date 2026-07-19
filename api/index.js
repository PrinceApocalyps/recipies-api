import express from "express"

import recipeRouter from "./recipies.js";
import reviewRouter from "./reviews.js";

const router = express.Router()
router.use("/recipies/:id/reviews", reviewRouter)
router.use("/recipies", recipeRouter)


export default router;