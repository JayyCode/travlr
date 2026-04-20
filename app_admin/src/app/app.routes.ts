import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { AddTripComponent } from './pages/add-trip.component';
import { EditTripComponent } from './pages/edit-trip.component';
import { LoginComponent } from './pages/login.component';
import { TripListingComponent } from './pages/trip-listing.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'trips' },
  { path: 'login', component: LoginComponent },
  { path: 'trips', component: TripListingComponent, canActivate: [authGuard] },
  { path: 'trips/new', component: AddTripComponent, canActivate: [authGuard] },
  { path: 'trips/:tripCode/edit', component: EditTripComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'trips' }
];
