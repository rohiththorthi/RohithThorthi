import { createFeatureSelector, createSelector } from '@ngrx/store';
import { RegistrationState } from './registration.reducer';

export const selectRegistrationState =
  createFeatureSelector<RegistrationState>('registration');

export const selectSubmitting = createSelector(
  selectRegistrationState,
  state => state.submitting
);

export const selectSavedRegistration = createSelector(
  selectRegistrationState,
  state => state.saved
);

export const selectRegistrationError = createSelector(
  selectRegistrationState,
  state => state.error
);
