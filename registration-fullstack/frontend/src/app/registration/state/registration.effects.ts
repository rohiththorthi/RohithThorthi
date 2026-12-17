import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of } from 'rxjs';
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
}
