import { Routes } from '@angular/router';
import { RegistrationComponent } from './registration/registration';

export const routes: Routes = [
  { path: '', component: RegistrationComponent },
  { path: '**', redirectTo: '' }
];
