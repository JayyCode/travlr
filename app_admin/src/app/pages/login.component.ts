import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly registerMode = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly submitting = signal(false);

  protected readonly authForm = this.formBuilder.nonNullable.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  protected toggleMode(): void {
    this.registerMode.update(mode => !mode);
    this.errorMessage.set('');
    this.authForm.controls.name.reset('');
  }

  protected submit(): void {
    this.authForm.markAllAsTouched();
    this.errorMessage.set('');

    if (this.registerMode() && !this.authForm.value.name) {
      this.errorMessage.set('Name is required to create the admin account.');
      return;
    }

    if (this.authForm.invalid) {
      return;
    }

    this.submitting.set(true);

    const { name, email, password } = this.authForm.getRawValue();
    const request = this.registerMode()
      ? this.authService.register({ name: name || '', email, password })
      : this.authService.login({ email, password });

    request.subscribe({
      next: () => {
        this.submitting.set(false);
        void this.router.navigate(['/trips']);
      },
      error: (error: HttpErrorResponse) => {
        this.submitting.set(false);
        this.errorMessage.set(error.error?.message || 'Unable to sign in right now.');
      }
    });
  }
}
