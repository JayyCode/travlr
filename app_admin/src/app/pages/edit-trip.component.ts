import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripFormComponent } from '../components/trip-form.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  imports: [TripFormComponent, RouterLink],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tripService = inject(TripDataService);

  protected readonly trip = signal<Trip | null>(null);
  protected readonly loading = signal(true);
  protected readonly busy = signal(false);
  protected readonly errorMessage = signal('');

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode');

    if (!tripCode) {
      this.errorMessage.set('Trip code is missing from the route.');
      this.loading.set(false);
      return;
    }

    this.tripService.getTrip(tripCode).subscribe({
      next: trip => {
        this.trip.set({
          ...trip,
          start: trip.start.slice(0, 10)
        });
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(error.error?.message || 'Unable to load trip details.');
        this.loading.set(false);
      }
    });
  }

  protected saveTrip(updatedTrip: Trip): void {
    const currentTrip = this.trip();
    if (!currentTrip) {
      return;
    }

    this.busy.set(true);
    this.errorMessage.set('');

    this.tripService.updateTrip(currentTrip.code, updatedTrip).subscribe({
      next: () => {
        this.busy.set(false);
        void this.router.navigate(['/trips']);
      },
      error: (error: HttpErrorResponse) => {
        this.busy.set(false);
        this.errorMessage.set(error.error?.message || 'Unable to update the trip.');
      }
    });
  }
}
