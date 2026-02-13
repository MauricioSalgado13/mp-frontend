import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LocationService } from '../../services/location.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private locationService: LocationService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.loading = true;
    const { email, password } = this.form.value;

    this.authService.login(email, password).subscribe({
      next: () => {
        // After successful login, request location permission and save it
        this.locationService.getLocation()
          .then(loc => {
            this.locationService.saveLocation(loc);
            this.snackBar.open('Ubicación guardada correctamente', 'Cerrar', { duration: 2000 });
          })
          .catch(err => {
            // Don't block navigation if location fails
            this.snackBar.open('No se pudo obtener ubicación: ' + (err?.message || err), 'Cerrar', { duration: 4000 });
          })
          .finally(() => {
            this.loading = false;
            this.snackBar.open('¡Inicio de sesión exitoso!', 'Cerrar', { duration: 2000 });
            this.router.navigate(['/profile']);
          });
      },
      error: (err) => {
        this.loading = false;
        const msg = err.error?.message || 'Credenciales inválidas';
        this.snackBar.open(msg, 'Cerrar', { duration: 5000 });
      }
    });
  }
}
