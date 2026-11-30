export type EstadoSesion =
  | 'REQUESTED'
  | 'CONFIRMED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'IN_SESSION'
  | 'COMPLETED'
  | 'REVIEWED';

export type Modalidad = 'VIRTUAL' | 'PRESENCIAL';

export type AccionSesion = 'confirmar' | 'rechazar' | 'cancelar' | 'iniciar' | 'completar';

export interface Sesion {
  id: number;
  nombreEstudiante: string;
  nombreTutor: string;
  nombreMateria: string;
  fechaHora: string;
  duracionMinutos: number;
  estado: EstadoSesion;
  modalidad: Modalidad;
}

export interface SesionPayload {
  tutorId: number;
  materiaId: number;
  fechaHora: string;
  duracionMinutos: number;
  modalidad: Modalidad;
}