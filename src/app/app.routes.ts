import { Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';
import { CharactersComponent } from './components/characters/characters.component';

export const routes: Routes = [
    {
        path: '', //ruta vacia
        redirectTo: 'main', // redirige a /main
        pathMatch: 'full', // dice que la ruta deve coincitar totalmente 
    },
    {
        path: 'main',
        component: MainComponent  //mustra el mainComponent
    },
    {
        path: 'characters',
        component: CharactersComponent,
        pathMatch: 'full'
    },
    

];
