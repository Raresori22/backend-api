import * as movieModel from "../models/movieModel.js";

const VALID_SORT_COLUMNS = ["id", "title", "year"];
const MAX_INTEGER = 2147483647;

function parsePositiveInt(text) {
    if (typeof text !== "string" || !/^\d+$/.test(text)) return null;
    const number = Number(text);
    return number >= 1 && number <= MAX_INTEGER ? number : null;
}

function sendError(res, status, code, message, details) {
    res.status(status).json({ error: { code, message, details } });
}

export async function getMovies(req, res) {
    const { director, year, sortBy = "id" } = req.query;
    let yearNumber;

    if (director !== undefined && (typeof director !== "string" || director.trim() === "")) {
        return sendError(res, 400, "INVALID_QUERY", "director must be a non-empty string");
    }

    if (year !== undefined) {
        yearNumber = parsePositiveInt(year);
        if (yearNumber === null) {
            return sendError(res, 400, "INVALID_QUERY", "year must be a positive integer");
        }
    }

    if (typeof sortBy !== "string" || !VALID_SORT_COLUMNS.includes(sortBy)) {
        return sendError(res, 400, "INVALID_QUERY", "sortBy must be 'id', 'year' or 'title'");
    }

    const movies = await movieModel.findAll({ director, year: yearNumber, sortBy });
    res.json(movies);
}

export async function getMovieById(req, res) {
    const movie = await movieModel.findById(res.locals.movieId);
    if (!movie) {
        return sendError(res, 404, "MOVIE_NOT_FOUND", "Movie not found");
    }
    res.json(movie);
}

export async function addMovie(req, res) {
    const created = await movieModel.create(req.body);
    res.status(201).location(`/movies/${created.id}`).json(created);
}

export async function replaceMovie(req, res) {
    const updated = await movieModel.replace(res.locals.movieId, req.body);
    if (!updated) {
        return sendError(res, 404, "MOVIE_NOT_FOUND", "Movie not found");
    }
    res.json(updated);
}

export async function updateMovie(req, res) {
    const updated = await movieModel.update(res.locals.movieId, req.body);
    if (!updated) {
        return sendError(res, 404, "MOVIE_NOT_FOUND", "Movie not found");
    }
    res.json(updated);
}

export async function deleteMovie(req, res) {
    const deleted = await movieModel.remove(res.locals.movieId);
    if (!deleted) {
        return sendError(res, 404, "MOVIE_NOT_FOUND", "Movie not found");
    }
    res.status(204).send();
}
