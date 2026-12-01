export default function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: { code: "INVALID_JSON", message: "Request body is not valid JSON" }
        });
    }
    if (err.code === "22001") {
        return res.status(400).json({
            error: { code: "VALIDATION_ERROR", message: "title and director can be at most 200 characters" }
        });
    }

    console.error(err);
    res.status(500).json({
        error: { code: "INTERNAL_SERVER_ERROR", message: "An unexpected server error occurred" }
    });
}
