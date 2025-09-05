import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FrontNavbarComponent } from "../../components/front-navbar/front-navbar.component";

@Component({
  selector: 'app-poke-front-layout',
  imports: [RouterOutlet, FrontNavbarComponent],
  templateUrl: './poke-front-layout.component.html',
})
export class PokeFrontLayoutComponent { }
