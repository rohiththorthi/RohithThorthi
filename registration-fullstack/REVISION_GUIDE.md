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

## Follow one registration request

1. `frontend/src/app/registration/registration.html` — form controls, validation messages, and submit event.
2. `frontend/src/app/registration/registration.ts` — typed reactive form, validators, `signal` for submit attempts, `computed` submit readiness, `effect` form reset after success, and NgRx dispatch/selectors.
3. `frontend/src/app/registration/state/registration.actions.ts` — request, success, and failure actions.
4. `registration.reducer.ts` and `registration.selectors.ts` — update and select shared submission state.
5. `registration.effects.ts` — calls the API with RxJS `exhaustMap`, maps success, and catches errors.
6. `frontend/src/app/registration/registration.service.ts` — `HttpClient` POST; returns an RxJS `Observable`.
7. `backend/src/main/java/com/example/registration/RegistrationController.java` — REST endpoint at `POST /api/registrations`.
8. `RegistrationService.java` and `RegistrationRepository.java` — application logic and Spring Data JPA database access.
9. `Registration.java` and `backend/src/main/resources/schema.sql` — entity-to-table mapping and SQL table definition.
10. The API response returns through the effect; NgRx state updates and Angular displays the saved registration ID or an error.

## Interview answer

“I built a standalone Angular registration screen using a typed reactive form. Validators run on the client for immediate feedback. The component dispatches an NgRx action; an effect calls an injectable `HttpClient` service using RxJS, then dispatches success or failure. The reducer updates state and selectors expose it to the component. Signals provide reactive UI state: `computed` derives whether the form can submit, and `effect` resets the form after a successful save. The Spring Boot controller validates the payload, delegates to a service, and the repository persists the entity to H2 using the SQL schema.”

## Topics to add in later practice

This slice demonstrates the form-to-database flow, routing, `signal`/`computed`/`effect`, RxJS operators, NgRx actions/reducer/selectors/effects, HttpClient, Java REST, and SQL. Cloud deployment remains a separate next step.
