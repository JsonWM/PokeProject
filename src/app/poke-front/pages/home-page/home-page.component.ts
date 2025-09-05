import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PokemonService } from '../../../pokemons/services/pokemons.service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop'
import { PokemonImagePipePipe } from "../../../pokemons/pipes/PokemonImagePipe.pipe";
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PaginationComponent } from "../../../shared/pagination/pagination.component";
import { map } from 'rxjs';
import { PaginationService } from '../../../shared/pagination/pagination.service';

@Component({
  selector: 'app-home-page',
  imports: [PokemonImagePipePipe, TitleCasePipe, RouterLink, PaginationComponent],
  templateUrl: './home-page.component.html',

})
export class HomePageComponent {

  pokemonService = inject(PokemonService);
  
  paginationService = inject(PaginationService);

  

  pokemonResource = rxResource({
    params: () => ({ page: this.paginationService.currentPage() - 1 }),
    stream: ({ params }) => {
      return this.pokemonService.getPokemons({ offset: params.page * 20 });
    }
  });

}
