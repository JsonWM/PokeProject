import { Pipe, type PipeTransform } from '@angular/core';


@Pipe({
  name: 'pokemonImagePipe',
})
export class PokemonImagePipePipe implements PipeTransform {

  transform(url:string): string {
    const urlId = url.split("/").at(6);
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${urlId}.png`


    return image;
  }

}
