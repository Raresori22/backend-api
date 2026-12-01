import pool from "../config/db.js";

const sortColumns = {
    id: "id",
    title: "title",
    year: "release_year"
};

const allowedFields = {
    title: "title",
    director: "director",
    year: "release_year"
};

export async function findAll(filters = {}) {
    const { director, year, sortBy = "id" } = filters;
    const conditions = [];
    const values = [];

    if (director !== undefined) {
        values.push(director);
        conditions.push(`LOWER(director) = LOWER($${values.length})`);
    }

    if (year !== undefined) {
        values.push(year);
        conditions.push(`release_year = $${values.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await pool.query(`
        SELECT
            id,
            title,
            director,
            release_year AS year
        FROM movies
        ${where}
        ORDER BY ${sortColumns[sortBy]}, id
    `, values);

    return result.rows;
}

export async function findById(id) {
    const result = await pool.query(`
        SELECT
            id,
            title,
            director,
            release_year AS year
        FROM movies
        WHERE id = $1
    `, [id]);

    return result.rows[0] || null;
}

export async function create({ title, director, year }) {
    const result = await pool.query(`
        INSERT INTO movies (
            title,
            director,
            release_year
        )
        VALUES ($1, $2, $3)
        RETURNING
            id,
            title,
            director,
            release_year AS year
    `, [title, director, year]);

    return result.rows[0];
}

export async function replace(id, { title, director, year }) {
    const result = await pool.query(`
        UPDATE movies
        SET
            title = $1,
            director = $2,
            release_year = $3
        WHERE id = $4
        RETURNING
            id,
            title,
            director,
            release_year AS year
    `, [title, director, year, id]);

    return result.rows[0] || null;
}

export async function update(id, updates) {
    const setClauses = [];
    const values = [];

    for (const [field, column] of Object.entries(allowedFields)) {
        if (updates[field] !== undefined) {
            values.push(updates[field]);
            setClauses.push(`${column} = $${values.length}`);
        }
    }

    values.push(id);
    const result = await pool.query(`
        UPDATE movies
        SET ${setClauses.join(", ")}
        WHERE id = $${values.length}
        RETURNING
            id,
            title,
            director,
            release_year AS year
    `, values);

    return result.rows[0] || null;
}

export async function remove(id) {
    const result = await pool.query(`
        DELETE FROM movies
        WHERE id = $1
        RETURNING id
    `, [id]);

    return result.rows[0] || null;
}
