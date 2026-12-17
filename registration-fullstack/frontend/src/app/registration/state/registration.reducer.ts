import { createReducer, on } from '@ngrx/store';
import { RegistrationResponse } from '../registration.models';
import * as RegistrationActions from './registration.actions';

export interface RegistrationState {
  submitting: boolean;
  saved: RegistrationResponse | null;
  error: string | null;
  registrations: RegistrationResponse[];
  loadingList: boolean;
  listError: string | null;
  selectedForEdit: RegistrationResponse | null;
  loadingForEdit: boolean;
  deletingId: number | null;
}

export const initialRegistrationState: RegistrationState = {
  submitting: false,
  saved: null,
  error: null,
  registrations: [],
  loadingList: false,
  listError: null,
  selectedForEdit: null,
  loadingForEdit: false,
  deletingId: null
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
    error: null,
    registrations: [response, ...state.registrations]
  })),
  on(RegistrationActions.registrationSubmissionFailed, (state, { message }) => ({
    ...state,
    submitting: false,
    saved: null,
    error: message
  })),
  on(RegistrationActions.registrationsLoadRequested, state => ({
    ...state,
    loadingList: true,
    listError: null
  })),
  on(RegistrationActions.registrationsLoadSucceeded, (state, { registrations }) => ({
    ...state,
    loadingList: false,
    registrations,
    listError: null
  })),
  on(RegistrationActions.registrationsLoadFailed, (state, { message }) => ({
    ...state,
    loadingList: false,
    listError: message
  })),
  on(RegistrationActions.registrationEditRequested, state => ({
    ...state,
    loadingForEdit: true,
    selectedForEdit: null,
    error: null
  })),
  on(RegistrationActions.registrationForEditLoaded, (state, { registration }) => ({
    ...state,
    loadingForEdit: false,
    selectedForEdit: registration
  })),
  on(RegistrationActions.registrationEditLoadFailed, (state, { message }) => ({
    ...state,
    loadingForEdit: false,
    error: message
  })),
  on(RegistrationActions.registrationUpdateRequested, state => ({
    ...state,
    submitting: true,
    saved: null,
    error: null
  })),
  on(RegistrationActions.registrationUpdateSucceeded, (state, { registration }) => ({
    ...state,
    submitting: false,
    saved: registration,
    selectedForEdit: null,
    error: null,
    registrations: state.registrations.map(item => item.id === registration.id ? registration : item)
  })),
  on(RegistrationActions.registrationUpdateFailed, (state, { message }) => ({
    ...state,
    submitting: false,
    error: message
  })),
  on(RegistrationActions.registrationDeleteRequested, (state, { id }) => ({
    ...state,
    deletingId: id,
    error: null
  })),
  on(RegistrationActions.registrationDeleteSucceeded, (state, { id }) => ({
    ...state,
    deletingId: null,
    registrations: state.registrations.filter(item => item.id !== id),
    selectedForEdit: state.selectedForEdit?.id === id ? null : state.selectedForEdit
  })),
  on(RegistrationActions.registrationDeleteFailed, (state, { message }) => ({
    ...state,
    deletingId: null,
    error: message
  })),
  on(RegistrationActions.registrationEditCanceled, state => ({
    ...state,
    selectedForEdit: null,
    loadingForEdit: false
  }))
);
