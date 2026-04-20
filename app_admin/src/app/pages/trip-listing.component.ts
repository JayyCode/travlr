import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TripCardComponent } from '../components/trip-card.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCardComponent, RouterLink],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {
  private readonly tripService = inject(TripDataService);

  protected readonly trips = signal<Trip[]>([]);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal('');
  protected readonly deletingTripCode = signal('');

  ngOnInit(): void {
    this.loadTrips();
  }

  protected loadTrips(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.tripService.getTrips().subscribe({
      next: trips => {
        this.trips.set(trips);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(error.error?.message || 'Unable to load trips.');
        this.loading.set(false);
      }
    });
  }

  protected removeTrip(tripCode: string): void {
    const confirmed = window.confirm(`Delete trip ${tripCode}? This cannot be undone.`);
    if (!confirmed) {
      return;
    }

    this.deletingTripCode.set(tripCode);
    this.errorMessage.set('');

    this.tripService.deleteTrip(tripCode).subscribe({
      next: () => {
        this.trips.update(trips => trips.filter(trip => trip.code !== tripCode));
        this.deletingTripCode.set('');
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(error.error?.message || 'Unable to delete trip.');
        this.deletingTripCode.set('');
      }
    });
  }
}
