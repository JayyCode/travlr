import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { API_BASE_URL } from './api.config';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class TripDataService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${API_BASE_URL}/trips`);
  }

  getTrip(tripCode: string): Observable<Trip> {
    return this.http.get<Trip>(`${API_BASE_URL}/trips/${tripCode}`);
  }

  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(`${API_BASE_URL}/trips`, trip, { headers: this.authHeaders() });
  }

  updateTrip(tripCode: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(`${API_BASE_URL}/trips/${tripCode}`, trip, { headers: this.authHeaders() });
  }

  deleteTrip(tripCode: string): Observable<void> {
    return this.http.delete<void>(`${API_BASE_URL}/trips/${tripCode}`, { headers: this.authHeaders() });
  }

  private authHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.token() ?? ''}`
    });
  }
}
