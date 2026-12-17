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

export const selectRegistrations = createSelector(
  selectRegistrationState,
  state => state.registrations
);

export const selectLoadingList = createSelector(
  selectRegistrationState,
  state => state.loadingList
);

export const selectListError = createSelector(
  selectRegistrationState,
  state => state.listError
);

export const selectSelectedForEdit = createSelector(
  selectRegistrationState,
  state => state.selectedForEdit
);

export const selectLoadingForEdit = createSelector(
  selectRegistrationState,
  state => state.loadingForEdit
);

export const selectDeletingId = createSelector(
  selectRegistrationState,
  state => state.deletingId
);
