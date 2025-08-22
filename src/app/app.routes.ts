import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EnvironmentInjector, inject } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'customers',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './CustomerListComponent',
      }).then((m) => m.CustomerListComponent),
  },

  // {
  //   path: 'cards',
  //   loadChildren: () =>
  //     loadRemoteModule({
  //       type: 'module',
  //       remoteEntry: 'http://localhost:4202/remoteEntry.js',
  //       exposedModule: './Module',
  //     }).then((m) => m.CardModule),
  // },
  // {
  //   path: 'notifications',
  //   loadChildren: () =>
  //     loadRemoteModule({
  //       type: 'module',
  //       remoteEntry: 'http://localhost:4203/remoteEntry.js',
  //       exposedModule: './Module',
  //     }).then((m) => m.NotificationModule),
  // },
];
