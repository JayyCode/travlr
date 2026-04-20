import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-form',
  imports: [ReactiveFormsModule],
  templateUrl: './trip-form.component.html',
  styleUrl: './trip-form.component.css'
})
export class TripFormComponent implements OnChanges {
  private readonly formBuilder = inject(FormBuilder);

  @Input() initialTrip: Trip | null = null;
  @Input() submitLabel = 'Save Trip';
  @Input() busy = false;
  @Output() formSubmit = new EventEmitter<Trip>();

  protected readonly tripForm = this.formBuilder.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: ['', Validators.required],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(20)]]
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialTrip'] && this.initialTrip) {
      this.tripForm.patchValue(this.initialTrip);
    }
  }

  protected submit(): void {
    this.tripForm.markAllAsTouched();

    if (this.tripForm.invalid) {
      return;
    }

    this.formSubmit.emit(this.tripForm.getRawValue());
  }
}
