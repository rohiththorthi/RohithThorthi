# Registration API

Spring Boot REST API that validates a registration request and stores it in a local H2 SQL database.

## Run

Requires Java 17+. The Maven wrapper downloads Maven on its first run.

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The API listens on port `8081` and supports:

- `POST /api/registrations` — create a registration.
- `GET /api/registrations` — list registrations.
- `GET /api/registrations/{id}` — retrieve one registration for editing.
- `PUT /api/registrations/{id}` — update a registration.
- `DELETE /api/registrations/{id}` — delete a registration.

H2 stores data at `C:/Users/USER/registrationdb.mv.db`, outside the OneDrive project folder, to avoid file-lock conflicts during sync.
