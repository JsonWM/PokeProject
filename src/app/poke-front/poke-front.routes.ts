import { Routes } from "@angular/router";
import { PokeFrontLayoutComponent } from "./layouts/poke-front-layout/poke-front-layout.component";
import { HomePageComponent } from "./pages/home-page/home-page.component";
import { PokemonPageComponent } from "./pages/pokemon-page/pokemon-page.component";

export const pokeFrontRoutes: Routes = [
    {
        path: '',
        component: PokeFrontLayoutComponent,
        children: [
            {
                path: '',
                component: HomePageComponent,
            },
            {
                path: 'pokemon/:name',
                component: PokemonPageComponent,
            },
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];

export default pokeFrontRoutes;