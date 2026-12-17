import { createAction, props } from '@ngrx/store';
import { RegistrationRequest, RegistrationResponse } from '../registration.models';

export const registrationSubmitted = createAction(
  '[Registration Form] Submitted',
  props<{ request: RegistrationRequest }>()
);

export const registrationSubmissionSucceeded = createAction(
  '[Registration API] Submission Succeeded',
  props<{ response: RegistrationResponse }>()
);

export const registrationSubmissionFailed = createAction(
  '[Registration API] Submission Failed',
  props<{ message: string }>()
);
