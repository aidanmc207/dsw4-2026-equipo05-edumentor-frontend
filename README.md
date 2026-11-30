# EduMentor Hub - Frontend

Frontend en Angular del proyecto EduMentor Hub, curso IF0009 Desarrollo de Software IV (UCR, II ciclo 2026), equipo 05.

Necesita el backend corriendo: [dsw4-2026-equipo05-edumentor-backend](https://github.com/aidanmc207/dsw4-2026-equipo05-edumentor-backend).

## Requisitos

- Node.js 22 (con npm)
- El backend levantado en el puerto 8080 (ver su README)

## Cómo correrlo

1. Levantar primero el backend. En el repo del backend:

   ```bash
   ./mvnw spring-boot:run
   ```

   Queda en `http://localhost:8080` y solo acepta conexiones desde la misma computadora.

2. En este repo, instalar las dependencias (solo la primera vez) y arrancar:

   ```bash
   npm install
   npm start
   ```

3. Abrir `http://localhost:4200`.

**Importante:** usar siempre `npm start`, nunca `ng serve` directo. `npm start` corre `ng serve --proxy-config proxy.conf.json`, que manda todas las llamadas de `/api` al backend en el puerto 8080. Con `ng serve` solo no se carga el proxy y todas las llamadas a la API fallan.

## Usuarios de prueba

Los crea el backend la primera vez que arranca. Todos tienen la contraseña `Edumentor2026`.

| Correo | Rol | Qué ve en el menú |
|---|---|---|
| coordinador@ucr.ac.cr | COORDINADOR | Materias (puede crear, editar y eliminar), Sesiones, Tutores |
| tutor@ucr.ac.cr | TUTOR | Materias, Mi disponibilidad, Mis sesiones, Tutores |
| tutora@ucr.ac.cr | TUTOR | Materias, Mi disponibilidad, Mis sesiones, Tutores |
| estudiante@ucr.ac.cr | ESTUDIANTE | Materias, Mis sesiones, Reservar sesión, Tutores |

## Pantallas

| Ruta | Quién entra | Qué hace |
|---|---|---|
| `/login` | Sin sesión | Inicio de sesión |
| `/inicio` | Cualquiera con sesión | Página de bienvenida |
| `/materias` | Cualquiera con sesión | Catálogo de materias; el coordinador lo administra |
| `/disponibilidad` | TUTOR | Matriz de horarios y bloques de disponibilidad |
| `/reservar` | ESTUDIANTE | Formulario para reservar una sesión |
| `/sesiones` | ESTUDIANTE, TUTOR y COORDINADOR | Mis sesiones, con las acciones según el estado. El coordinador ve todas las sesiones en modo lectura |
| `/sesiones/:id/evaluar` | ESTUDIANTE | Evaluar una sesión completada con 1 a 5 estrellas y un comentario opcional |
| `/sesiones/:id/recursos` | ESTUDIANTE y TUTOR | Enlaces de estudio de la sesión; el tutor los agrega y elimina |
| `/tutores` | Cualquiera con sesión | Tutores con su calificación promedio |
| `/tutores/:id` | Cualquiera con sesión | Perfil del tutor: promedio y evaluaciones recibidas |

Si alguien entra a una ruta sin sesión lo manda a `/login`, y si su rol no tiene permiso lo manda a `/inicio`.

## Cómo está hecho

- Angular con componentes standalone y formularios reactivos tipados.
- `interceptors/auth.interceptor.ts`: agrega `Authorization: Bearer <token>` a cada petición. Si el backend responde 401 (token vencido o inválido) cierra la sesión y manda al login.
- `guards/`: `sesionGuard` pide sesión iniciada, `sinSesionGuard` evita volver al login con sesión abierta y `rolGuard` revisa los roles que cada ruta pone en `data.roles`.
- El token, el rol y el nombre se guardan en `localStorage` con las claves `token`, `rol` y `nombre`.
- Idiomas español e inglés con `ngx-translate`. Los textos están en `public/i18n/es.json` y `public/i18n/en.json`, y el idioma se cambia con el selector de arriba.

Carpetas dentro de `src/app`: `components`, `services`, `models`, `guards` e `interceptors`.

## Accesibilidad

La auditoría de Lighthouse está en `docs/lighthouse/`: un reporte HTML por pantalla y un `README.md` con el resumen. Las 10 pantallas sacaron 100 en accesibilidad, en modo celular y con la sesión del rol que corresponde.

## Pruebas

```bash
npm test
```

## Equipo

| Integrante | Módulo |
|---|---|
| Aidan | Login, interceptor, guardas y menú según el rol |
| Andreé | Catálogo de materias y matriz de horarios |
| Javier | Reserva de sesiones y Mis sesiones |
| Akil | Evaluaciones, recursos e idiomas |
