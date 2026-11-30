import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evaluacion, EvaluacionPayload } from '../models/evaluacion.model';

@Injectable({
  providedIn: 'root',
})
export class EvaluacionService {
  private http = inject(HttpClient);

  evaluar(sesionId: number, payload: EvaluacionPayload): Observable<Evaluacion> {
    return this.http.post<Evaluacion>(`/api/sesiones/${sesionId}/evaluacion`, payload);
  }

  obtenerDeTutor(tutorId: number): Observable<Evaluacion[]> {
    return this.http.get<Evaluacion[]>(`/api/tutores/${tutorId}/evaluaciones`);
  }
}
