export interface Recurso {
  id: number;
  sesionId: number;
  titulo: string;
  urlRecurso: string;
}

export interface RecursoPayload {
  titulo: string;
  urlRecurso: string;
}
