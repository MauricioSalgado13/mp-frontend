import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UsersService, User } from '../../services/users.service';
import { PokemonService, PokemonDetail } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-details',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatSnackBarModule],
  templateUrl: './pokemon-details.component.html',
  styleUrls: ['./pokemon-details.component.scss']
})
export class PokemonDetailsComponent implements OnInit {
  user: User | null = null;
  pokemonDetails: PokemonDetail[] = [];
  loading = true;

  constructor(
    private usersService: UsersService,
    private pokemonService: PokemonService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPokemonDetails();
  }

  loadPokemonDetails(): void {
    this.usersService.getProfile().subscribe({
      next: (user) => {
        this.user = user;
        if (user.pokemons && user.pokemons.length > 0) {
          this.pokemonService.getPokemonsDetails(user.pokemons).subscribe({
            next: (details) => {
              this.pokemonDetails = details;
              this.loading = false;
              this.cdr.markForCheck();
            },
            error: (err) => {
              this.loading = false;
              this.snackBar.open('Error al obtener detalles de pokémon', 'Cerrar', { duration: 5000 });
              this.cdr.markForCheck();
            }
          });
        } else {
          this.loading = false;
          this.cdr.markForCheck();
        }
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Error al cargar perfil', 'Cerrar', { duration: 5000 });
        this.cdr.markForCheck();
      }
    });
  }
}
