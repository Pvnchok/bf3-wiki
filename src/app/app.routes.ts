import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { MapsPage } from './pages/maps-page/maps-page';
import { WeaponsPage } from './pages/weapons-page/weapons-page';
import { CharactersPage } from './pages/characters-page/characters-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'mapas', component: MapsPage },
  { path: 'armas', component: WeaponsPage },
  { path: 'personajes', component: CharactersPage },
  { path: '**', redirectTo: '' }
];