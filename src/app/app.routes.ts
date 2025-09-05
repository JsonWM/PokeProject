import { Routes } from '@angular/router';
import { PokeFrontLayoutComponent } from './poke-front/layouts/poke-front-layout/poke-front-layout.component';

export const routes: Routes = [
    {
        path:'',
        
        loadChildren:() => import('./poke-front/poke-front.routes')
    }
];
