# Brickyard

A starter Angular application with a .NET REST API and a PostgreSQL container.
The home page calls `GET /api/status` to demonstrate the frontend-to-API connection.

## Local development

Install Node.js 22.22.3 or later in the 22.x series (or another version supported
by Angular 22) and the .NET 10 SDK.
Run the API and frontend in separate terminals:

```sh
dotnet run --project backend
```

```sh
cd frontend
npm ci
npm start
```

Open http://localhost:4200. The Angular development server proxies `/api` requests
to the API on http://localhost:5187. Run the frontend tests with `npm test` and
build it with `npm run build`.

## Containers

Install Docker and Docker Compose. Set a strong PostgreSQL password in your
environment or in an untracked root `.env` file as `POSTGRES_PASSWORD`, then run:

```sh
docker compose up --build -d
```

Open http://localhost:8080. The web container serves Angular and proxies `/api/`
to the API container. PostgreSQL is available to other containers at `db:5432`,
with database and user `brickyard`; its data persists in the `postgres_data`
volume. The starter API does **not** connect to PostgreSQL yet: add a database
provider and configure credentials securely when implementing persistence.
The database and API ports are not published to the host.

Run `docker compose down` to stop the services. The database volume is retained;
`docker compose down -v` also deletes its data. PostgreSQL initializes its
password only when the data volume is first created.

The web container serves HTTP only. For an internet-facing deployment, put it
behind a properly configured HTTPS reverse proxy and manage secrets separately.
