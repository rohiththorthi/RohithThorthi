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

export const registrationsLoadRequested = createAction('[Registration List] Load Requested');
export const registrationsLoadSucceeded = createAction(
  '[Registration API] List Loaded',
  props<{ registrations: RegistrationResponse[] }>()
);
export const registrationsLoadFailed = createAction(
  '[Registration API] List Load Failed',
  props<{ message: string }>()
);

export const registrationEditRequested = createAction(
  '[Registration List] Edit Requested',
  props<{ id: number }>()
);
export const registrationForEditLoaded = createAction(
  '[Registration API] Registration Loaded For Edit',
  props<{ registration: RegistrationResponse }>()
);
export const registrationEditLoadFailed = createAction(
  '[Registration API] Edit Load Failed',
  props<{ message: string }>()
);
export const registrationUpdateRequested = createAction(
  '[Registration Form] Update Requested',
  props<{ id: number; request: RegistrationRequest }>()
);
export const registrationUpdateSucceeded = createAction(
  '[Registration API] Update Succeeded',
  props<{ registration: RegistrationResponse }>()
);
export const registrationUpdateFailed = createAction(
  '[Registration API] Update Failed',
  props<{ message: string }>()
);

export const registrationDeleteRequested = createAction(
  '[Registration List] Delete Requested',
  props<{ id: number }>()
);
export const registrationDeleteSucceeded = createAction(
  '[Registration API] Delete Succeeded',
  props<{ id: number }>()
);
export const registrationDeleteFailed = createAction(
  '[Registration API] Delete Failed',
  props<{ message: string }>()
);

export const registrationEditCanceled = createAction('[Registration Form] Edit Canceled');
