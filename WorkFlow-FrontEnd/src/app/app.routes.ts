import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'main',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '',
    loadChildren: () => import('./modules/main/main-module').then((c) => c.MainModule),

  },

   {
    path: 'login',
    loadComponent: () => import('./modules/Auth/login/login').then((c) => c.Login),

  },

];
