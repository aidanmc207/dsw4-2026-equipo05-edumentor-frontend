import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { UsuarioService } from '../../services/usuario.service';
import { Tutor } from '../../models/usuario.model';
import { EstrellasComponent } from '../estrellas/estrellas.component';

@Component({
  selector: 'app-tutores',
  imports: [CommonModule, RouterLink, TranslatePipe, EstrellasComponent],
  templateUrl: './tutores.component.html',
  styles: `
    .numero-promedio {
      margin-left: 0.5rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class TutoresComponent implements OnInit {
  private usuarioService = inject(UsuarioService);

  tutores = signal<Tutor[]>([]);
  mensaje = signal('');

  ngOnInit(): void {
    this.usuarioService.obtenerTutores().subscribe({
      next: (data) => this.tutores.set(data),
      error: (err) => this.mensaje.set(err?.error?.detail ?? 'tutores.errorCargar'),
    });
  }
}
