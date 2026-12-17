import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegistrationRequest, RegistrationResponse } from './registration.models';

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/registrations';

  list(): Observable<RegistrationResponse[]> {
    return this.http.get<RegistrationResponse[]>(this.apiUrl);
  }

  get(id: number): Observable<RegistrationResponse> {
    return this.http.get<RegistrationResponse>(`${this.apiUrl}/${id}`);
  }

  create(request: RegistrationRequest): Observable<RegistrationResponse> {
    return this.http.post<RegistrationResponse>(this.apiUrl, request);
  }

  update(id: number, request: RegistrationRequest): Observable<RegistrationResponse> {
    return this.http.put<RegistrationResponse>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
