import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'appareils',
    loadComponent: () => import('./appareils/appareils.page').then( m => m.AppareilsPage)
  },
  {
    path: 'single-appareil',
    loadComponent: () => import('./single-appareil/single-appareil.page').then( m => m.SingleAppareilPage)
  },
];
