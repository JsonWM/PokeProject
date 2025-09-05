import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { PokemonsResponse } from '../interfaces/pokemons.interface';
import { PokemonResponse } from '../interfaces/pokemon.interface';


const API_URL = "https://pokeapi.co/api/v2/pokemon";

interface Options{
    offset?:number;
    limit?:number;
}

@Injectable({providedIn: 'root'})
export class PokemonService {
    
    http = inject(HttpClient);

    getPokemons(options:Options):Observable<PokemonsResponse>{

        const {offset = 0, limit = 20} = options;
    
        return this.http.get<PokemonsResponse>(API_URL,{
            params:{
                offset,
                limit
            }
        });
    }

    getPokemon(pokemon:string):Observable<PokemonResponse>{
        return this.http.get<PokemonResponse>(`${API_URL}/${pokemon}`)
    }

    
}