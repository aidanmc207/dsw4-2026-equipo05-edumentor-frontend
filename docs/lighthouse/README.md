# Auditoría Lighthouse de accesibilidad

Lighthouse 13.6.0, categoría Accesibilidad, modo celular, con la sesión iniciada del rol que corresponde a cada pantalla (estilo "cuaderno cuadriculado").

| Pantalla | Ruta | Rol | Nota |
|---|---|---|---|
| Login | `/login` | sin sesión | 100 |
| Inicio | `/inicio` | coordinador | 100 |
| Catálogo de materias | `/materias` | coordinador | 100 |
| Tutores | `/tutores` | coordinador | 100 |
| Perfil del tutor | `/tutores/:id` | coordinador | 100 |
| Mi disponibilidad | `/disponibilidad` | tutor | 100 |
| Mis sesiones | `/sesiones` | tutor | 100 |
| Recursos de la sesión | `/sesiones/:id/recursos` | tutor | 100 |
| Reservar sesión | `/reservar` | estudiante | 100 |
| Evaluar sesión | `/sesiones/:id/evaluar` | estudiante | 100 |

Cada `lighthouse-*.html` es el reporte completo; se abre en el navegador.
