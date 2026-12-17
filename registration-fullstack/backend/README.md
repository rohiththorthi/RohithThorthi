# Registration API

Spring Boot REST API that validates a registration request and stores it in a local H2 SQL database.

## Run

Requires Java 17+. The Maven wrapper downloads Maven on its first run.

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The API accepts `POST http://localhost:8080/api/registrations`. H2 stores data in `backend/data/registrationdb_v2`.
