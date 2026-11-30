import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { EvaluacionService } from '../../services/evaluacion.service';
import { UsuarioService } from '../../services/usuario.service';
import { Evaluacion } from '../../models/evaluacion.model';
import { Tutor } from '../../models/usuario.model';
import { EstrellasComponent } from '../estrellas/estrellas.component';

@Component({
  selector: 'app-perfil-tutor',
  imports: [CommonModule, RouterLink, TranslatePipe, EstrellasComponent],
  templateUrl: './perfil-tutor.component.html',
  styleUrl: './perfil-tutor.component.css',
})
export class PerfilTutorComponent implements OnInit {
  private usuarioService = inject(UsuarioService);
  private evaluacionService = inject(EvaluacionService);
  private tutorId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  tutor = signal<Tutor | null>(null);
  evaluaciones = signal<Evaluacion[]>([]);
  mensaje = signal('');

  ngOnInit(): void {
    // El nombre y el promedio vienen de la lista de tutores; los comentarios, de sus evaluaciones
    this.usuarioService.obtenerTutores().subscribe({
      next: (tutores) => {
        const encontrado = tutores.find((t) => t.id === this.tutorId);
        if (encontrado) {
          this.tutor.set(encontrado);
        } else {
          this.mensaje.set('tutores.noEncontrado');
        }
      },
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'tutores.errorCargar'),
    });
    this.evaluacionService.obtenerDeTutor(this.tutorId).subscribe({
      next: (data) => this.evaluaciones.set(data),
    });
  }
}
