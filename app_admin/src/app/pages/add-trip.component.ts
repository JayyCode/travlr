import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TripFormComponent } from '../components/trip-form.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  imports: [TripFormComponent, RouterLink],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTripComponent {
  private readonly tripService = inject(TripDataService);
  private readonly router = inject(Router);

  protected readonly errorMessage = signal('');
  protected readonly busy = signal(false);

  protected saveTrip(trip: Trip): void {
    this.busy.set(true);
    this.errorMessage.set('');

    this.tripService.addTrip(trip).subscribe({
      next: () => {
        this.busy.set(false);
        void this.router.navigate(['/trips']);
      },
      error: (error: HttpErrorResponse) => {
        this.busy.set(false);
        this.errorMessage.set(error.error?.message || 'Unable to create the trip.');
      }
    });
  }
}
