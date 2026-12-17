# Registration Full Stack App

<img width="1817" height="773" alt="image" src="https://github.com/user-attachments/assets/c4755ce9-16f8-4a06-94b2-6da5d0b9abe0" />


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

The API listens on `http://localhost:8081`. H2 stores the records in the local user profile at `C:/Users/USER/registrationdb.mv.db`, outside the OneDrive project folder.

H2 console: `http://localhost:8081/h2-console` with JDBC URL `jdbc:h2:file:C:/Users/USER/registrationdb`, username `sa`, and an empty password.
