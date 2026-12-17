# Registration Full Stack App

A learning project for end-to-end registration CRUD: Angular reactive form and NgRx → Spring Boot REST API → H2 SQL database.

The UI creates, lists, loads for editing, updates, and deletes registrations. The API exposes `POST`, `GET`, `PUT`, and `DELETE` under `/api/registrations`.

For a concept-by-concept interview recap, open [REVISION_GUIDE.md](REVISION_GUIDE.md).

## Run the frontend

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:4200`.

## Run the backend

Requires Java 17+. The Maven wrapper downloads Maven on its first run.

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8080`. The Angular form posts to `POST /api/registrations`. H2 stores the records in `backend/data/registrationdb_v2`.

H2 console: `http://localhost:8080/h2-console` with JDBC URL `jdbc:h2:file:./data/registrationdb_v2`, username `sa`, and an empty password.
