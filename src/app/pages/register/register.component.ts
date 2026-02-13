import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { LocationService, Location } from '../../services/location.service';
import { PokemonSelectionComponent } from '../../components/pokemon-selection/pokemon-selection.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    PokemonSelectionComponent,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  location: Location | null = null;

  constructor(
    private fb: FormBuilder,
    private usersService: UsersService,
    private locationService: LocationService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      birthDate: ['', [Validators.required, this.ageValidator.bind(this)]],
      pokemons: [[], [Validators.required, Validators.minLength(2), Validators.maxLength(6)]]
    });

    this.requestLocation();
  }

  ageValidator(control: any) {
    if (!control.value) return null;
    const birthDate = new Date(control.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 12 ? null : { ageValidator: true };
  }

  requestLocation(): void {
    this.locationService.getLocation()
      .then(loc => {
        this.location = loc;
        this.locationService.saveLocation(loc);
        this.snackBar.open('Ubicación obtenida correctamente', 'Cerrar', { duration: 2000 });
      })
      .catch(err => {
        this.snackBar.open('Error al obtener ubicación: ' + err.message, 'Cerrar', { duration: 5000 });
      });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.loading = true;
    const formValue = this.form.value;
    this.usersService.register({
      email: formValue.email,
      password: formValue.password,
      isAdmin: false,
      pokemons: formValue.pokemons
    }).subscribe({
      next: (user) => {
        this.snackBar.open('¡Registro exitoso!', 'Cerrar', { duration: 2000 });
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        const msg = err.error?.message || 'Error en el registro';
        this.snackBar.open(msg, 'Cerrar', { duration: 5000 });
      }
    });
  }
}
