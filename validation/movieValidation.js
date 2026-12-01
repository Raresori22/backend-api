import Joi from "joi";

const currentYear = new Date().getFullYear();

export const movieSchema = Joi.object({
    title: Joi.string().trim().min(1).max(200).required(),
    director: Joi.string().trim().min(1).max(200).required(),
    year: Joi.number().integer().min(1888).max(currentYear + 5).required(),
}).unknown(false);

export const patchMovieSchema = movieSchema
    .fork(["title", "director", "year"], (field) => field.optional())
    .min(1);
