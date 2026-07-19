import express, { response } from "express";
const router = express.Router({mergeParams: true});

let reviews = [
  { id: 1, recipeId: 1, reviewer: "Sam", rating: 5, comment: "Restaurant quality." },
  { id: 2, recipeId: 1, reviewer: "Priya", rating: 4, comment: "Good but a little salty." },
  { id: 3, recipeId: 2, reviewer: "Alex", rating: 5, comment: "My new go-to." },
];

let nextReviewId = 4;


router.get("/" , (req, res) =>{
    const recipeId = Number(req.params.id)
    const response = reviews.filter((review) => recipeId === review.recipeId)

    if(response.length === 0){
        return res.status(404).send("NO reviews")
    }

    res.json(response)
    
})

export default router;