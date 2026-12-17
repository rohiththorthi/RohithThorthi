export interface RegistrationRequest {
  fullName: string;
  email: string;
  city: string;
  postalCode: string;
  emailUpdates: boolean;
}

export interface RegistrationResponse {
  id: number;
  fullName: string;
  email: string;
  city: string;
  postalCode: string;
  emailUpdates: boolean;
}
