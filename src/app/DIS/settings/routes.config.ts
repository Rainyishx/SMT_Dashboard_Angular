import { Routes } from '@angular/router';
import { AppTemplateRoutes } from '@dis/settings/routes/routes.template.config';
import { RoleTypes } from '@dis/auth/roles.enum';
import { Dashboard2Component } from 'src/app/dashboard_2/dashboard_2.component';

// Import your app views below and add the array below
// For reference, see routes.template.config.js

export const AppRoutes: Routes = [
  // Define a default redirect
  { path: '', pathMatch: 'full', redirectTo: '/dashboard' },
  { path: 'dashboard_2', component: Dashboard2Component },
  ...AppTemplateRoutes
];
