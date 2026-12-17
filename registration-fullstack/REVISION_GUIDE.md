# Interview Revision Guide

## Open and run the project

Open the `registration-fullstack` folder in VS Code. Its `README.md` has the run commands. Start the Angular frontend and Spring Boot backend in separate terminals.

```powershell
cd frontend
npm start
```

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Then open `http://localhost:4200`.

## Follow registration CRUD

| Operation | Angular path | API path | Backend / database path |
|---|---|---|---|
| Create | Form submit → `registrationSubmitted` action → NgRx effect → `HttpClient.post` | `POST /api/registrations` | Controller → service → `repository.save` → H2; response updates NgRx state. |
| Read list | Component dispatches load action → effect → `HttpClient.get` | `GET /api/registrations` | Controller → service → `repository.findAll` → H2; results render in the table. |
| Read one | Edit button dispatches edit action → effect → `HttpClient.get(id)` | `GET /api/registrations/{id}` | Service loads the row; Angular effect fills the form for editing. |
| Update | Edit form submit → update action → effect → `HttpClient.put` | `PUT /api/registrations/{id}` | Service finds the entity, changes fields, and saves it; reducer replaces the row. |
| Delete | Delete button dispatches delete action → effect → `HttpClient.delete` | `DELETE /api/registrations/{id}` | Service finds and deletes the entity; reducer removes the row. |

Key files: `frontend/src/app/registration/registration.html` (form/table), `registration.ts` (typed form, `signal`, `computed`, `effect`, action dispatch), `state/registration.actions.ts`, `registration.reducer.ts`, `registration.selectors.ts`, `registration.effects.ts` (RxJS async flows), and `registration.service.ts` (`HttpClient`). The backend controller routes requests to the service and JPA repository; `Registration.java` maps to the table in `backend/src/main/resources/schema.sql`.

## Interview answer

“I built a standalone Angular CRUD screen using a typed reactive form. It validates inputs, lists saved registrations, loads a selected row for editing, updates it, and deletes it. The component dispatches NgRx actions; effects call an injectable `HttpClient` service using RxJS and dispatch success or failure. The reducer updates shared state and selectors expose it to the UI. Signals provide local reactive UI state. On the backend, Spring Boot controllers validate and route requests to a service and JPA repository, which persists changes to H2 using a SQL schema.”

## Topics to add in later practice

This slice demonstrates CRUD, routing, `signal`/`computed`/`effect`, RxJS operators, NgRx actions/reducer/selectors/effects, HttpClient, Java REST, and SQL. Cloud deployment remains a separate next step.
