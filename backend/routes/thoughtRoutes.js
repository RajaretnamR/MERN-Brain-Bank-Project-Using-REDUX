
import express from "express";
import { getThoughts , createThoughts , updateThought , deleteThought , getFavorite , toggleFavorite ,  getStats } from "../controllers/thoughtController.js";


//Router ah express la irudnhu call panure 1st :
const router = express.Router();


router.get("/favorites/all" , getFavorite);

router.get("/stats/summary", getStats);

 


//Get all the Thougts with endpoint :
router.route("/")
.get(getThoughts)
.post(createThoughts)


router.patch("/:id/favorite" , toggleFavorite);

router.route("/:id")
.put(updateThought)
.delete(deleteThought)


export default router;


