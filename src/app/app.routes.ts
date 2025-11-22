import { Routes } from '@angular/router';
import { publicGuard, privateGuard } from './guards/auth.guard';
import { AnalisisComponent } from './components/analisis/analisis.component';
import { RegistroComponent } from './components/registro/registro.component';
import { LoginComponent } from './components/login/login.component';
import { RecuperarPasswordComponent } from './components/recuperar-password/recuperar-password.component';
import { ClinicaComponent } from './components/clinica/clinica.component';
import { LayoutWithNavbarComponent } from './layouts/layout-with-navbar/layout-with-navbar.component';
import { AdminGuard } from './guards/admin.guard';
import { PerfilComponent } from './components/perfil/perfil.component';

export const routes: Routes = [
  // ======================================
  // RUTAS PÚBLICAS (sin navbar)
  // ======================================
  {
    path: '',
    loadComponent: () => import('./components/home/home.component')
      .then(c => c.HomeComponent),
    canActivate: [publicGuard]
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'registro',
    component: RegistroComponent
  },
  {
    path: 'recuperar-password',
    component: RecuperarPasswordComponent
  },

  // ======================================
  // RUTAS PRIVADAS (con navbar)
  // ======================================
  {
    path: '',
    component: LayoutWithNavbarComponent,
    canActivate: [privateGuard],
    children: [
      {
        path: 'clinica',
        component: ClinicaComponent
      },
      {
        path: 'analisis',
        component: AnalisisComponent
      },
       {
        path: 'perfil',
        component: PerfilComponent
      },

      // {
      //  path: 'laboratorios',
      //  component:LabCoponet,
       // canActivate:[AdminGuard] // solo admin 
     // }
    ]
  },

  // Ruta 404
  { path: '**', redirectTo: '' }
];

