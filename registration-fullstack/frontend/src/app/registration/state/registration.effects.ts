import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, mergeMap, of, switchMap } from 'rxjs';
import { RegistrationService } from '../registration.service';
import * as RegistrationActions from './registration.actions';

@Injectable()
export class RegistrationEffects {
  private readonly actions$ = inject(Actions);
  private readonly registrationService = inject(RegistrationService);

  readonly submitRegistration$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RegistrationActions.registrationSubmitted),
      exhaustMap(({ request }) =>
        this.registrationService.create(request).pipe(
          map(response => RegistrationActions.registrationSubmissionSucceeded({ response })),
          catchError(() => of(RegistrationActions.registrationSubmissionFailed({
            message: 'Could not save registration. Check that the API is running, then try again.'
          })))
        )
      )
    )
  );

  readonly loadRegistrations$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RegistrationActions.registrationsLoadRequested),
      switchMap(() => this.registrationService.list().pipe(
        map(registrations => RegistrationActions.registrationsLoadSucceeded({ registrations })),
        catchError(() => of(RegistrationActions.registrationsLoadFailed({
          message: 'Could not load registrations. Check that the API is running, then try again.'
        })))
      ))
    )
  );

  readonly loadRegistrationForEdit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RegistrationActions.registrationEditRequested),
      switchMap(({ id }) => this.registrationService.get(id).pipe(
        map(registration => RegistrationActions.registrationForEditLoaded({ registration })),
        catchError(() => of(RegistrationActions.registrationEditLoadFailed({
          message: 'Could not load this registration.'
        })))
      ))
    )
  );

  readonly updateRegistration$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RegistrationActions.registrationUpdateRequested),
      exhaustMap(({ id, request }) => this.registrationService.update(id, request).pipe(
        map(registration => RegistrationActions.registrationUpdateSucceeded({ registration })),
        catchError(() => of(RegistrationActions.registrationUpdateFailed({
          message: 'Could not update registration. Please try again.'
        })))
      ))
    )
  );

  readonly deleteRegistration$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RegistrationActions.registrationDeleteRequested),
      mergeMap(({ id }) => this.registrationService.delete(id).pipe(
        map(() => RegistrationActions.registrationDeleteSucceeded({ id })),
        catchError(() => of(RegistrationActions.registrationDeleteFailed({
          message: 'Could not delete registration. Please try again.'
        })))
      ))
    )
  );
}
