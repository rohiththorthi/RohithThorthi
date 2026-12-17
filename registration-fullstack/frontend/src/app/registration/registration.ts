import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { map, startWith } from 'rxjs';
import * as RegistrationActions from './state/registration.actions';
import { selectRegistrationError, selectSavedRegistration, selectSubmitting } from './state/registration.selectors';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class RegistrationComponent {
  private readonly store = inject(Store);

  readonly submitting = this.store.selectSignal(selectSubmitting);
  readonly success = this.store.selectSignal(selectSavedRegistration);
  readonly errorMessage = this.store.selectSignal(selectRegistrationError);
  readonly saveAttempted = signal(false);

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
    }
  });

  submit(): void {
    this.saveAttempted.set(true);
    this.registrationForm.markAllAsTouched();
    if (this.registrationForm.invalid) return;
    this.store.dispatch(RegistrationActions.registrationSubmitted({
      request: this.registrationForm.getRawValue()
    }));
  }
}
