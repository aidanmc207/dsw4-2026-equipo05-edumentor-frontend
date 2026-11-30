import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../services/auth.service';
import { SesionService } from '../../services/sesion.service';
import { AccionSesion, Sesion } from '../../models/sesion.model';

@Component({
  selector: 'app-mis-sesiones',
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './mis-sesiones.component.html',
  styleUrl: './mis-sesiones.component.css',
})
export class MisSesionesComponent implements OnInit {
  private sesionService = inject(SesionService);
  private traductor = inject(TranslateService);
  private router = inject(Router);

  rol = inject(AuthService).rol;

  sesiones = signal<Sesion[]>([]);
  mensaje = signal('');

  // Hora actual como signal: al cambiar cada 30 s, Angular vuelve a revisar si el botón Iniciar se habilita
  ahora = signal(Date.now());

  constructor() {
    const reloj = setInterval(() => this.ahora.set(Date.now()), 30000);
    inject(DestroyRef).onDestroy(() => clearInterval(reloj));
  }

  // El coordinador ve todas las sesiones (solo lectura); los demás, las suyas
  esCoordinador = this.rol() === 'COORDINADOR';

  ngOnInit(): void {
    const peticion = this.esCoordinador
      ? this.sesionService.obtenerTodas()
      : this.sesionService.obtenerMisSesiones();
    peticion.subscribe({
      next: (data) => this.sesiones.set(data),
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'sesiones.errorCargar'),
    });
  }

  irAReservar(): void {
    this.router.navigate(['/reservar']);
  }

  // El botón solo se habilita mientras dura la sesión
  puedeIniciar(sesion: Sesion): boolean {
    const inicio = new Date(sesion.fechaHora).getTime();
    const fin = inicio + sesion.duracionMinutos * 60000;
    const ahora = this.ahora();
    return ahora >= inicio && ahora <= fin;
  }

  // Los recursos tienen sentido desde que la sesión está confirmada
  tieneRecursos(sesion: Sesion): boolean {
    return !this.esCoordinador && ['CONFIRMED', 'IN_SESSION', 'COMPLETED', 'REVIEWED'].includes(sesion.estado);
  }

  puedeCancelar(sesion: Sesion): boolean {
    if (sesion.estado === 'CONFIRMED') {
      return !this.esCoordinador;
    }
    return sesion.estado === 'REQUESTED' && this.rol() === 'ESTUDIANTE';
  }

  ejecutar(sesion: Sesion, accion: AccionSesion): void {
    this.sesionService.cambiarEstado(sesion.id, accion).subscribe({
      next: (actualizada) => {
        this.mensaje.set('');
        this.sesiones.update((lista) => lista.map((s) => (s.id === actualizada.id ? actualizada : s)));
      },
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'sesiones.errorAccion'),
    });
  }

  cancelar(sesion: Sesion): void {
    const pregunta = this.traductor.instant('sesiones.confirmarCancelar', { materia: sesion.nombreMateria });
    if (confirm(pregunta)) {
      this.ejecutar(sesion, 'cancelar');
    }
  }
}