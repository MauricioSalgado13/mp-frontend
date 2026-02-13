import { Component, OnInit, forwardRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PokemonService } from '../../services/pokemon.service';
import { MatListModule } from '@angular/material/list';
import { MatPaginatorModule, PageEvent, MatPaginatorIntl } from '@angular/material/paginator';

@Component({
  selector: 'app-pokemon-selection',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule, MatProgressSpinnerModule, MatSnackBarModule, ReactiveFormsModule, MatListModule, MatPaginatorModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PokemonSelectionComponent),
      multi: true
    },
    { provide: MatPaginatorIntl, useValue: getSpanishPaginatorIntl() }
  ],
  templateUrl: './pokemon-selection.component.html',
  styleUrls: ['./pokemon-selection.component.scss']
})
export class PokemonSelectionComponent implements OnInit, ControlValueAccessor {
  pokemons: any[] = [];
  selectedPokemons: string[] = [];
  loading = true;
  // pagination
  pageSize = 12;
  pageIndex = 0;
  totalPages = 10; // limit to 10 pages
  totalItems = this.pageSize * this.totalPages;

  private onChange: any = () => {};
  private onTouched: any = () => {};

  constructor(
    private pokemonService: PokemonService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPage(this.pageIndex);
  }

  loadPage(pageIndex: number): void {
    this.loading = true;
    const offset = pageIndex * this.pageSize;
    this.pokemonService.getFirstNPokemons(this.pageSize, offset).subscribe({
      next: (pokemons) => {
        this.pokemons = pokemons;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Error al obtener pokémon', 'Cerrar', { duration: 5000 });
        this.cdr.markForCheck();
      }
    });
  }

  onPage(event: PageEvent): void {
    // Ensure we don't go beyond configured max pages
    const newIndex = Math.min(event.pageIndex, this.totalPages - 1);
    this.pageIndex = newIndex;
    this.loadPage(this.pageIndex);
  }

  togglePokemon(name: string): void {
    const index = this.selectedPokemons.indexOf(name);
    if (index >= 0) {
      this.selectedPokemons.splice(index, 1);
    } else if (this.selectedPokemons.length < 6) {
      this.selectedPokemons.push(name);
    }
    this.onChange(this.selectedPokemons);
  }

  writeValue(value: any): void {
    if (value) {
      this.selectedPokemons = Array.isArray(value) ? value : [];
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {}
}

/**
 * Spanish MatPaginator labels
 */
function getSpanishPaginatorIntl(): MatPaginatorIntl {
  const intl = new MatPaginatorIntl();
  intl.itemsPerPageLabel = 'Elementos por página:';
  intl.nextPageLabel = 'Siguiente página';
  intl.previousPageLabel = 'Página anterior';
  intl.firstPageLabel = 'Primera página';
  intl.lastPageLabel = 'Última página';
  intl.getRangeLabel = (page: number, pageSize: number, length: number) => {
    if (length === 0 || pageSize === 0) {
      return `0 de ${length}`;
    }
    const startIndex = page * pageSize;
    // If the start index exceeds the list length, do not try and fix the end index to the end.
    const endIndex = Math.min(startIndex + pageSize, length);
    return `${startIndex + 1} - ${endIndex} de ${length}`;
  };
  return intl;
}
