import { createReducer, on } from '@ngrx/store';
import { RegistrationResponse } from '../registration.models';
import * as RegistrationActions from './registration.actions';

export interface RegistrationState {
  submitting: boolean;
  saved: RegistrationResponse | null;
  error: string | null;
}

export const initialRegistrationState: RegistrationState = {
  submitting: false,
  saved: null,
  error: null
};

export const registrationReducer = createReducer(
  initialRegistrationState,
  on(RegistrationActions.registrationSubmitted, state => ({
    ...state,
    submitting: true,
    saved: null,
    error: null
  })),
  on(RegistrationActions.registrationSubmissionSucceeded, (state, { response }) => ({
    ...state,
    submitting: false,
    saved: response,
    error: null
  })),
  on(RegistrationActions.registrationSubmissionFailed, (state, { message }) => ({
    ...state,
    submitting: false,
    saved: null,
    error: message
  }))
);
