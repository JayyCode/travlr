import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly authService = inject(AuthService);

  protected readonly title = 'Travlr Admin';
  protected readonly isAuthenticated = computed(() => this.authService.isAuthenticated());
  protected readonly currentUser = computed(() => this.authService.currentUser());

  protected logout(): void {
    this.authService.logout();
  }
}
