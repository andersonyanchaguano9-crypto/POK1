import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export interface Pokemon {
  id: number;
  name: string;
  url: string;
  sprite: string;
  types: string[];
  height: number;
  weight: number;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonList(limit: number = 151, offset: number = 0): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`);
  }

  getPokemonDetail(url: string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(url);
  }

  getAllPokemonWithDetails(limit: number = 151): Observable<Pokemon[]> {
    return this.getPokemonList(limit).pipe(
      switchMap(response => {
        const detailRequests = response.results.map(pokemon => 
          this.getPokemonDetail(pokemon.url)
        );
        
        return forkJoin(detailRequests).pipe(
          map(details => 
            details.map(detail => ({
              id: detail.id,
              name: detail.name,
              url: `${this.baseUrl}/pokemon/${detail.id}`,
              sprite: detail.sprites.front_default,
              types: detail.types.map(t => t.type.name),
              height: detail.height,
              weight: detail.weight
            }))
          )
        );
      })
    );
  }

  searchPokemon(name: string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.baseUrl}/pokemon/${name.toLowerCase()}`);
  }
}