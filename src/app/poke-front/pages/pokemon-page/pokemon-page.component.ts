import { Component, inject, signal } from '@angular/core';
import { PokemonService } from '../../../pokemons/services/pokemons.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { PaginationService } from '../../../shared/pagination/pagination.service';
 

@Component({
  selector: 'app-pokemon-page',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './pokemon-page.component.html',
})
export class PokemonPageComponent {
  paginationService = inject(PaginationService);


  pokemonService = inject(PokemonService);
  activatedRoute = inject(ActivatedRoute);
  pokemonParam   = signal(this.activatedRoute.snapshot.params['name']);

  



  pokemonResource = rxResource({
    params: () => ({ param: this.pokemonParam() }),
    stream: ({ params }) => {
      return this.pokemonService.getPokemon(params.param);
    }
  });
}
