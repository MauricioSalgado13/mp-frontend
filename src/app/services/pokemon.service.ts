import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface PokemonDetail {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  abilities: Array<{
    ability: {
      name: string;
    };
    is_hidden: boolean;
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2';
  private cachedPokemons: Map<string, PokemonDetail> = new Map();

  constructor(private http: HttpClient) {}

  getFirstNPokemons(limit = 12, offset = 0): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/pokemon?limit=${limit}&offset=${offset}`)
      .pipe(
        map(response => response.results.map((p: any) => ({ name: p.name, url: p.url })))
      );
  }

  getPokemonDetail(name: string): Observable<PokemonDetail> {
    if (this.cachedPokemons.has(name)) {
      return of(this.cachedPokemons.get(name)!);
    }
    return this.http.get<PokemonDetail>(`${this.apiUrl}/pokemon/${name}`)
      .pipe(
        tap((detail: PokemonDetail) => this.cachedPokemons.set(name, detail))
      );
  }

  getPokemonsDetails(names: string[]): Observable<PokemonDetail[]> {
    return new Observable(observer => {
      const details: PokemonDetail[] = [];
      let completed = 0;

      names.forEach((name, index) => {
        this.getPokemonDetail(name).subscribe({
          next: (detail) => {
            details[index] = detail;
            completed++;
            if (completed === names.length) {
              observer.next(details);
              observer.complete();
            }
          },
          error: (err) => observer.error(err)
        });
      });
    });
  }
}

import { tap } from 'rxjs/operators';
