# backend-api

A small Movie REST API built twice, as two separate projects:

- **JavaScript** (repository root): Node.js + Express, with a PostgreSQL database.
- **Python** (`python/` folder): FastAPI, with the movies kept in memory (no database needed).

Both run on `http://localhost:3000`. Example requests are in `requests.http`.

## Running the JavaScript version

Requirements: Node.js and PostgreSQL.

1. Create a database and load the sample data:
   ```
   psql -d <your_database> -f database.sql
   ```
2. Create a `.env` file in the repository root:
   ```
   PGHOST=localhost
   PGPORT=5432
   PGDATABASE=<your_database>
   PGUSER=<your_user>
   PGPASSWORD=<your_password>
   PORT=3000
   ```
3. Install and start:
   ```
   npm install
   npm run dev
   ```

## Running the Python version

Requirements: Python 3.

```
cd python
python -m venv .venv
.venv\Scripts\activate        # Windows (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
```

Then start one of the two versions:

```
python main.py                              # basic version
uvicorn main_pydantic:app --port 3000       # version using Pydantic models
```
