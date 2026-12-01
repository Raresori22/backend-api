export default function validateMovie(schema) {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body ?? {}, { abortEarly: false });

        if (error) {
            const details = error.details.map((detail) => detail.message);
            return res.status(400).json({
                error: {
                    code: "VALIDATION_ERROR",
                    message: "Movie data is invalid",
                    details
                }
            });
        }

        req.body = value;
        next();
    };
}
