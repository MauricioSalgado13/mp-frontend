import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { ProfileSuccessDialogComponent } from './profile-success-dialog.component';
import { UsersService, User } from '../../services/users.service';
import { PokemonSelectionComponent } from '../../components/pokemon-selection/pokemon-selection.component';

@Component({
  selector: 'app-profile',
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
    PokemonSelectionComponent,
    MatDialogModule,
    ProfileSuccessDialogComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  form!: FormGroup;
  user: User | null = null;
  loading = true;

  constructor(
    private fb: FormBuilder,
    private usersService: UsersService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      password: ['', [Validators.minLength(6)]],
      pokemons: [[], [Validators.required, Validators.minLength(2)]]
    });

    this.loadProfile();
  }

  loadProfile(): void {
    this.usersService.getProfile().subscribe({
      next: (user) => {
        this.user = user;
        this.form.patchValue({ pokemons: user.pokemons });
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Error al cargar perfil', 'Cerrar', { duration: 5000 });
        this.cdr.markForCheck();
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid || !this.user) return;

    const { password, pokemons } = this.form.value;
    const updateDto: any = { pokemons };
    if (password) {
      updateDto.password = password;
    }

    this.usersService.updateUser(this.user._id!, updateDto).subscribe({
      next: () => {
        this.dialog.open(ProfileSuccessDialogComponent);
        this.loadProfile();
      },
      error: (err) => {
        const msg = err.error?.message || 'Error al actualizar perfil';
        this.snackBar.open(msg, 'Cerrar', { duration: 5000 });
      }
    });
  }
}
