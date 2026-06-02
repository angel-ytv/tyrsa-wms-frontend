import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { MaterialesComponent } from './pages/materiales/materiales';
import { MovimientosComponent } from './pages/movimientos/movimientos';
import { EmbarquesComponent } from './pages/embarques/embarques';
import { ReportesComponent } from './pages/reportes/reportes';
import { PerfilComponent } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'materiales', component: MaterialesComponent },
  { path: 'movimientos', component: MovimientosComponent },
  { path: 'embarques', component: EmbarquesComponent },
  { path: 'reportes', component: ReportesComponent },
  { path: 'perfil', component: PerfilComponent },

  { path: '**', redirectTo: 'login' }
];