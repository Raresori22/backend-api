import "dotenv/config";
import express from "express";
import morgan from "morgan";
import pool from "./config/db.js";
import movieRouter from "./routes/movies.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
    res.send("Hello from Express");
});

app.use("/movies", movieRouter);

app.get("/health/database", async (req, res) => {
    const result = await pool.query("SELECT NOW() AS database_time");
    res.json({
        status: "ok",
        databaseTime: result.rows[0].database_time
    });
});

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});
