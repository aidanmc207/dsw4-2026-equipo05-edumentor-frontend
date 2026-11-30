import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { EvaluacionService } from '../../services/evaluacion.service';
import { SesionService } from '../../services/sesion.service';
import { Sesion } from '../../models/sesion.model';

@Component({
  selector: 'app-evaluacion-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './evaluacion-form.component.html',
  styleUrl: './evaluacion-form.component.css',
})
export class EvaluacionFormComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private evaluacionService = inject(EvaluacionService);
  private sesionService = inject(SesionService);
  private router = inject(Router);
  private sesionId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  estrellas = [1, 2, 3, 4, 5];
  sesion = signal<Sesion | null>(null);
  mensaje = signal('');
  enviando = signal(false);

  form = this.fb.group({
    calificacionEstrellas: this.fb.control<number | null>(null, Validators.required),
    comentario: ['', Validators.maxLength(500)],
  });

  ngOnInit(): void {
    // No hay endpoint de una sola sesión, así que se busca entre las sesiones del usuario
    this.sesionService.obtenerMisSesiones().subscribe({
      next: (sesiones) => {
        const encontrada = sesiones.find((s) => s.id === this.sesionId && s.estado === 'COMPLETED');
        if (encontrada) {
          this.sesion.set(encontrada);
        } else {
          this.mensaje.set('evaluacion.errorSesion');
        }
      },
      error: () => this.mensaje.set('evaluacion.errorSesion'),
    });
  }

  invalido(campo: 'calificacionEstrellas' | 'comentario'): boolean {
    const control = this.form.controls[campo];
    return control.touched && control.invalid;
  }

  enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('evaluacion.revisarCampos');
      return;
    }

    const valores = this.form.getRawValue();
    this.enviando.set(true);
    this.evaluacionService
      .evaluar(this.sesionId, {
        calificacionEstrellas: Number(valores.calificacionEstrellas),
        comentario: valores.comentario.trim(),
      })
      .subscribe({
        next: () => this.router.navigate(['/sesiones']),
        error: (err) => {
          this.enviando.set(false);
          if (err.status === 409) {
            this.mensaje.set(err?.error?.detail ?? 'evaluacion.errorYaEvaluada');
          } else {
            this.mensaje.set(err?.error?.detail ?? 'evaluacion.errorEnviar');
          }
        },
      });
  }
}
