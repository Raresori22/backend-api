import express from "express";
import {
    getMovies,
    getMovieById,
    addMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
} from "../controllers/movieController.js";
import validateMovieId from "../middleware/validateMovieId.js";
import validateMovie from "../middleware/validateMovie.js";
import { movieSchema, patchMovieSchema } from "../validation/movieValidation.js";

const router = express.Router();

router.get("/", getMovies);
router.get("/:id", validateMovieId, getMovieById);
router.post("/", validateMovie(movieSchema), addMovie);
router.put("/:id", validateMovieId, validateMovie(movieSchema), replaceMovie);
router.patch("/:id", validateMovieId, validateMovie(patchMovieSchema), updateMovie);
router.delete("/:id", validateMovieId, deleteMovie);

export default router;
