import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../services/auth.service';
import { RecursoService } from '../../services/recurso.service';
import { SesionService } from '../../services/sesion.service';
import { Recurso } from '../../models/recurso.model';
import { Sesion } from '../../models/sesion.model';

@Component({
  selector: 'app-recursos-sesion',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './recursos-sesion.component.html',
  styleUrl: './recursos-sesion.component.css',
})
export class RecursosSesionComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private recursoService = inject(RecursoService);
  private sesionService = inject(SesionService);
  private traductor = inject(TranslateService);
  private sesionId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  // Solo el tutor de la sesión agrega o elimina; el backend lo vuelve a validar
  esTutor = inject(AuthService).rol() === 'TUTOR';

  sesion = signal<Sesion | null>(null);
  recursos = signal<Recurso[]>([]);
  mensaje = signal('');

  form = this.fb.group({
    titulo: ['', [Validators.required, Validators.maxLength(150)]],
    urlRecurso: ['', [Validators.required, Validators.maxLength(500), Validators.pattern(/^https?:\/\/\S+$/)]],
  });

  ngOnInit(): void {
    this.sesionService.obtenerMisSesiones().subscribe({
      next: (sesiones) => this.sesion.set(sesiones.find((s) => s.id === this.sesionId) ?? null),
    });
    this.recursoService.listar(this.sesionId).subscribe({
      next: (data) => this.recursos.set(data),
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'recursos.errorCargar'),
    });
  }

  invalido(campo: 'titulo' | 'urlRecurso'): boolean {
    const control = this.form.controls[campo];
    return control.touched && control.invalid;
  }

  agregar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.mensaje.set('recursos.revisarCampos');
      return;
    }
    this.recursoService.agregar(this.sesionId, this.form.getRawValue()).subscribe({
      next: (nuevo) => {
        this.mensaje.set('');
        this.recursos.update((lista) => [...lista, nuevo]);
        this.form.reset();
      },
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'recursos.errorGuardar'),
    });
  }

  eliminar(recurso: Recurso): void {
    if (!confirm(this.traductor.instant('recursos.confirmarEliminar', { titulo: recurso.titulo }))) {
      return;
    }
    this.recursoService.eliminar(recurso.id).subscribe({
      next: () => this.recursos.update((lista) => lista.filter((r) => r.id !== recurso.id)),
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'recursos.errorEliminar'),
    });
  }
}
