export interface Evaluacion {
  id: number;
  sesionId: number;
  calificacionEstrellas: number;
  comentario: string | null;
  fechaEvaluacion: string;
}

export interface EvaluacionPayload {
  calificacionEstrellas: number;
  comentario: string;
}
