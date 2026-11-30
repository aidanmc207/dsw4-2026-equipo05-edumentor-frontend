import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { forkJoin } from 'rxjs';
import { MateriaService } from '../../services/materia.service';
import { SesionService } from '../../services/sesion.service';
import { UsuarioService } from '../../services/usuario.service';
import { Materia } from '../../models/materia.model';
import { Modalidad } from '../../models/sesion.model';
import { Tutor } from '../../models/usuario.model';

type CampoReserva = 'tutorId' | 'materiaId' | 'fechaHora' | 'duracionMinutos' | 'modalidad';

const fechaFutura = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) {
    return null;
  }
  return new Date(control.value) > new Date() ? null : { fechaPasada: true };
};

@Component({
  selector: 'app-reserva-form',
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
  templateUrl: './reserva-form.component.html',
  styleUrl: './reserva-form.component.css',
})
export class ReservaFormComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private sesionService = inject(SesionService);
  private usuarioService = inject(UsuarioService);
  private materiaService = inject(MateriaService);
  private router = inject(Router);

  modalidades: Modalidad[] = ['VIRTUAL', 'PRESENCIAL'];

  tutores = signal<Tutor[]>([]);
  materias = signal<Materia[]>([]);
  mensaje = signal('');
  enviando = signal(false);

  form = this.fb.group({
    tutorId: this.fb.control<number | null>(null, Validators.required),
    materiaId: this.fb.control<number | null>(null, Validators.required),
    fechaHora: ['', [Validators.required, fechaFutura]],
    duracionMinutos: [60, [Validators.required, Validators.min(30), Validators.max(240)]],
    modalidad: this.fb.control<Modalidad>('VIRTUAL', Validators.required),
  });

  ngOnInit(): void {
    forkJoin({
      tutores: this.usuarioService.obtenerTutores(),
      materias: this.materiaService.obtenerMaterias(),
    }).subscribe({
      next: ({ tutores, materias }) => {
        this.tutores.set(tutores);
        this.materias.set(materias);
      },
      error: () => this.mensaje.set('reserva.errorCargarDatos'),
    });
  }

  invalido(campo: CampoReserva): boolean {
    const control = this.form.controls[campo];
    return control.touched && control.invalid;
  }

  reservar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('reserva.revisarCampos');
      return;
    }

    const valores = this.form.getRawValue();
    this.enviando.set(true);
    this.sesionService
      .reservar({
        tutorId: Number(valores.tutorId),
        materiaId: Number(valores.materiaId),
        fechaHora: valores.fechaHora,
        duracionMinutos: valores.duracionMinutos,
        modalidad: valores.modalidad,
      })
      .subscribe({
        next: () => this.router.navigate(['/sesiones']),
        error: (err) => {
          this.enviando.set(false);
          this.mensaje.set(err?.error?.detail ?? 'reserva.errorReservar');
        },
      });
  }

  volver(): void {
    this.router.navigate(['/sesiones']);
  }
}