import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tutor } from '../models/usuario.model';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private http = inject(HttpClient);

  obtenerTutores(): Observable<Tutor[]> {
    return this.http.get<Tutor[]>('/api/usuarios/tutores');
  }
}