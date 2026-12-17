import { Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { map, startWith } from 'rxjs';
import * as RegistrationActions from './state/registration.actions';
import {
  selectDeletingId,
  selectListError,
  selectLoadingForEdit,
  selectLoadingList,
  selectRegistrationError,
  selectRegistrations,
  selectSavedRegistration,
  selectSelectedForEdit,
  selectSubmitting
} from './state/registration.selectors';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class RegistrationComponent implements OnInit {
  private readonly store = inject(Store);

  readonly submitting = this.store.selectSignal(selectSubmitting);
  readonly success = this.store.selectSignal(selectSavedRegistration);
  readonly errorMessage = this.store.selectSignal(selectRegistrationError);
  readonly registrations = this.store.selectSignal(selectRegistrations);
  readonly loadingList = this.store.selectSignal(selectLoadingList);
  readonly listError = this.store.selectSignal(selectListError);
  readonly selectedForEdit = this.store.selectSignal(selectSelectedForEdit);
  readonly loadingForEdit = this.store.selectSignal(selectLoadingForEdit);
  readonly deletingId = this.store.selectSignal(selectDeletingId);
  readonly saveAttempted = signal(false);
  readonly editingId = signal<number | null>(null);

  readonly registrationForm = new FormGroup({
    fullName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    city: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    postalCode: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    emailUpdates: new FormControl(false, { nonNullable: true })
  });

  readonly validFieldCount = toSignal(
    this.registrationForm.valueChanges.pipe(
      startWith(this.registrationForm.getRawValue()),
      map(() => Object.values(this.registrationForm.controls).filter(control => control.valid).length)
    ),
    { initialValue: 1 }
  );

  readonly canSubmit = computed(() =>
    this.validFieldCount() === Object.keys(this.registrationForm.controls).length && !this.submitting()
  );

  private readonly resetFormOnSuccess = effect(() => {
    if (this.success()) {
      this.registrationForm.reset();
      this.saveAttempted.set(false);
      this.editingId.set(null);
    }
  });

  private readonly populateFormForEdit = effect(() => {
    const registration = this.selectedForEdit();
    if (registration) {
      this.editingId.set(registration.id);
      this.registrationForm.setValue({
        fullName: registration.fullName,
        email: registration.email,
        city: registration.city,
        postalCode: registration.postalCode,
        emailUpdates: registration.emailUpdates
      });
    }
  });

  ngOnInit(): void {
    this.store.dispatch(RegistrationActions.registrationsLoadRequested());
  }

  submit(): void {
    this.saveAttempted.set(true);
    this.registrationForm.markAllAsTouched();
    if (this.registrationForm.invalid) return;
    const request = this.registrationForm.getRawValue();
    const id = this.editingId();
    if (id === null) {
      this.store.dispatch(RegistrationActions.registrationSubmitted({ request }));
    } else {
      this.store.dispatch(RegistrationActions.registrationUpdateRequested({ id, request }));
    }
  }

  edit(id: number): void {
    this.store.dispatch(RegistrationActions.registrationEditRequested({ id }));
  }

  cancelEdit(): void {
    this.store.dispatch(RegistrationActions.registrationEditCanceled());
    this.registrationForm.reset();
    this.editingId.set(null);
    this.saveAttempted.set(false);
  }

  delete(id: number): void {
    this.store.dispatch(RegistrationActions.registrationDeleteRequested({ id }));
  }
}
