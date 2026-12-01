const MAX_INTEGER = 2147483647; // largest PostgreSQL INTEGER

export default function validateMovieId(req, res, next) {
    const text = req.params.id;
    if (typeof text !== "string" || !/^\d+$/.test(text)) {
        return res.status(400).json({
            error: { code: "INVALID_ID", message: "Id must be a positive integer" }
        });
    }

    const number = Number(text);
    if (number < 1 || number > MAX_INTEGER) {
        return res.status(400).json({
            error: { code: "INVALID_ID", message: "Id must be a positive integer" }
        });
    }

    res.locals.movieId = number;
    next();
}
