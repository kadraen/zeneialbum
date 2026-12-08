import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AlbumList } from './album-list/album-list';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home, title: 'Főoldal | Zenei toplista' },
  { path: 'toplista', component: AlbumList, title: 'Toplista | Zenei toplista' },
  { path: 'nevjegy', component: About, title: 'Névjegy | Zenei toplista' },
  { path: '**', redirectTo: '' },
];
