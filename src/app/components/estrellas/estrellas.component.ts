import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

// Muestra de 0 a 5 estrellas para un promedio o una calificación (solo lectura)
@Component({
  selector: 'app-estrellas',
  imports: [CommonModule, TranslatePipe],
  template: `
    <span class="estrellas" role="img" [attr.aria-label]="'estrellas.valor' | translate: { valor: texto() }">
      <svg *ngFor="let n of [1, 2, 3, 4, 5]" viewBox="0 0 24 24" aria-hidden="true" [class.llena]="n <= llenas()">
        <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9z" />
      </svg>
    </span>
  `,
  styles: `
    .estrellas {
      display: inline-flex;
      gap: 2px;
      vertical-align: middle;
    }

    /* Vacía: trazo claro. Llena: tinta con relleno de resaltador, para que se distingan de un vistazo */
    svg {
      width: 1.25rem;
      height: 1.25rem;
      fill: none;
      stroke: #9fb0d4;
      stroke-width: 1.5;
      stroke-linejoin: round;
    }

    svg.llena {
      fill: var(--resaltador-amarillo);
      stroke: var(--color-primario);
      stroke-width: 1.8;
    }
  `,
})
export class EstrellasComponent {
  valor = input(0);

  // Un promedio de 4.4 pinta 4 estrellas; el número exacto va en el texto para lectores de pantalla
  llenas = computed(() => Math.round(this.valor()));
  texto = computed(() => this.valor().toFixed(1));
}
