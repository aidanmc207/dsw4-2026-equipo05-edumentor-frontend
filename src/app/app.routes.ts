import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { MateriaListComponent } from './components/materia-list/materia-list.component';
import { MatrizHorariosComponent } from './components/matriz-horarios/matriz-horarios.component';
import { MisSesionesComponent } from './components/mis-sesiones/mis-sesiones.component';
import { ReservaFormComponent } from './components/reserva-form/reserva-form.component';
import { EvaluacionFormComponent } from './components/evaluacion-form/evaluacion-form.component';
import { RecursosSesionComponent } from './components/recursos-sesion/recursos-sesion.component';
import { TutoresComponent } from './components/tutores/tutores.component';
import { PerfilTutorComponent } from './components/perfil-tutor/perfil-tutor.component';
import { sesionGuard } from './guards/sesion.guard';
import { sinSesionGuard } from './guards/sin-sesion.guard';
import { rolGuard } from './guards/rol.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [sinSesionGuard] },
  { path: 'inicio', component: InicioComponent, canActivate: [sesionGuard] },
  { path: 'materias', component: MateriaListComponent, canActivate: [sesionGuard] },
  {
    path: 'disponibilidad',
    component: MatrizHorariosComponent,
    canActivate: [sesionGuard, rolGuard],
    data: { roles: ['TUTOR'] },
  },
  {
    path: 'sesiones',
    component: MisSesionesComponent,
    canActivate: [sesionGuard, rolGuard],
    data: { roles: ['ESTUDIANTE', 'TUTOR', 'COORDINADOR'] },
  },
  {
    path: 'reservar',
    component: ReservaFormComponent,
    canActivate: [sesionGuard, rolGuard],
    data: { roles: ['ESTUDIANTE'] },
  },
  {
    path: 'sesiones/:id/evaluar',
    component: EvaluacionFormComponent,
    canActivate: [sesionGuard, rolGuard],
    data: { roles: ['ESTUDIANTE'] },
  },
  {
    path: 'sesiones/:id/recursos',
    component: RecursosSesionComponent,
    canActivate: [sesionGuard, rolGuard],
    data: { roles: ['ESTUDIANTE', 'TUTOR'] },
  },
  { path: 'tutores', component: TutoresComponent, canActivate: [sesionGuard] },
  { path: 'tutores/:id', component: PerfilTutorComponent, canActivate: [sesionGuard] },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: '**', redirectTo: 'inicio' },
];