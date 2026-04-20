import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  imports: [RouterLink, DatePipe],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {
  @Input({ required: true }) trip!: Trip;
  @Input() deleting = false;
  @Output() deleteTrip = new EventEmitter<string>();

  protected requestDelete(): void {
    this.deleteTrip.emit(this.trip.code);
  }
}
