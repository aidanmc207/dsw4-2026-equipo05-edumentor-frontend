import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Recurso, RecursoPayload } from '../models/recurso.model';

@Injectable({
  providedIn: 'root',
})
export class RecursoService {
  private http = inject(HttpClient);

  listar(sesionId: number): Observable<Recurso[]> {
    return this.http.get<Recurso[]>(`/api/sesiones/${sesionId}/recursos`);
  }

  agregar(sesionId: number, payload: RecursoPayload): Observable<Recurso> {
    return this.http.post<Recurso>(`/api/sesiones/${sesionId}/recursos`, payload);
  }

  eliminar(recursoId: number): Observable<void> {
    return this.http.delete<void>(`/api/recursos/${recursoId}`);
  }
}
