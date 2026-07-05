# Guía de flujo de desarrollo — SaludLink Frontend

## 1. Entorno local

| Componente | URL |
|------------|-----|
| Frontend | `http://localhost:4200` |
| Backend API | `http://localhost:8080/api` |
| Swagger | `http://localhost:8080/swagger-ui.html` |

### Variables (Angular environments)

| Archivo | `apiUrl` |
|---------|----------|
| `src/environments/environment.ts` | `/api` (producción / Netlify) |
| `src/environments/environment.development.ts` | `http://localhost:8080/api` |

No uses `.env` ni `VITE_*`: este proyecto es **Angular**, no Vite.

## 2. Autenticación

1. `POST /api/auth/login` o registro por rol.
2. Guardar JWT en `localStorage` (`saludlink_token`).
3. El interceptor adjunta `Authorization: Bearer <token>`.
4. `GET /api/auth/me` devuelve `patientId`, `doctorId`, `institutionId`.

## 3. Flujos principales

### Paciente
- Onboarding → `/perfilsalud` → dashboard
- Citas: `/paciente/citas/buscar-especialista` → … → pago → confirmada
- Teleconsulta: `/paciente/consulta/videollamada?appointmentId=<id>`

### Médico
- Credenciales: `/validacioncredenciales` → `POST /api/doctors/me/credentials`
- Horarios: panel → `POST /api/doctors/me/availability`

### Institución
- Registro: `POST /api/institutions/register` + login
- Panel: `/admin/dashboard` → dashboard, médicos, reportes, citas

## 4. Despliegue

### Backend (Render)
1. Blueprint [`render.yaml`](../../../SaludLink/SaludLink/render.yaml)
2. Verificar `/actuator/health`
3. `CORS_ALLOWED_ORIGINS=https://<app>.netlify.app,http://localhost:4200`

### Frontend (Netlify)
1. Build: `npm run build`
2. Publish: `dist/saludlink-frontend/browser`
3. Proxy `/api/*` → Render (ver `netlify.toml`)

## 5. Checklist post-deploy

- [ ] Login paciente / médico / institución
- [ ] Crear cita y pagar
- [ ] Unirse a teleconsulta
- [ ] Panel institucional carga dashboard y médicos
- [ ] SOS muestra contactos de emergencia
