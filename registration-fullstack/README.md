# Registration Full Stack App



<img width="1817" height="773" alt="image" src="https://github.com/user-attachments/assets/c4755ce9-16f8-4a06-94b2-6da5d0b9abe0" />


A learning project for an end-to-end registration flow: Angular reactive form → Spring Boot REST API → H2 SQL database.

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
