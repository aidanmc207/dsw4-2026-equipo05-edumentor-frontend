import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccionSesion, Sesion, SesionPayload } from '../models/sesion.model';

@Injectable({
  providedIn: 'root',
})
export class SesionService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/sesiones';

  obtenerMisSesiones(): Observable<Sesion[]> {
    return this.http.get<Sesion[]>(`${this.baseUrl}/mias`);
  }

  // Solo para el coordinador: todas las sesiones del sistema
  obtenerTodas(): Observable<Sesion[]> {
    return this.http.get<Sesion[]>(this.baseUrl);
  }

  reservar(payload: SesionPayload): Observable<Sesion> {
    return this.http.post<Sesion>(this.baseUrl, payload);
  }

  cambiarEstado(id: number, accion: AccionSesion): Observable<Sesion> {
    return this.http.put<Sesion>(`${this.baseUrl}/${id}/${accion}`, {});
  }
}