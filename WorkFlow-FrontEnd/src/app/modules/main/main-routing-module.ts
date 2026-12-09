import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main-component';
import { DashboardComponent } from './Layouts/dashboard-component/dashboard-component';

const routes: Routes = [
  {
    path: 'workFlow',
    redirectTo: '',
    pathMatch: 'full',
  },

  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard/home',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        children: [
          {
            path: '',
            redirectTo: 'home',
            pathMatch: 'full',
          },
          {
            path: 'home',
            loadComponent: () =>
              import('./Layouts/dashboard-component/pages/home-component/home-component').then(
                (c) => c.HomeComponent,
              ),
          },
          {
            path: 'employee-requests',
            loadComponent: () =>
              import('./Layouts/dashboard-component/pages/employee-requests/employee-requests').then(
                (c) => c.EmployeeRequestsComponent,
              ),
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
