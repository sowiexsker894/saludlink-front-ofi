# SaludLink Frontend

SPA Angular 21 para la plataforma SaludLink. Consume la API REST del backend (`SaludLink`) con JWT.

## Requisitos

- Node.js 22+
- npm 11+
- Backend en `http://localhost:8080` (desarrollo)

## Desarrollo local

```powershell
cd SaludLink_frontend/saludlink-frontend
npm install
npm start
```

Abre `http://localhost:4200`. En desarrollo la API apunta a `http://localhost:8080/api` (`environment.development.ts`).

Asegúrate de que el backend tenga CORS para `http://localhost:4200`.

## Build de producción

```powershell
npm run build
```

Salida: `dist/saludlink-frontend/browser`

## Despliegue en Netlify

1. Conecta el repositorio en [Netlify](https://app.netlify.com).
2. Configuración (también en [`netlify.toml`](netlify.toml)):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist/saludlink-frontend/browser`
   - **Node version:** 22
3. Actualiza la URL del proxy API en `netlify.toml`:
   ```toml
   to = "https://<tu-api-en-render>.onrender.com/api/:splat"
   ```
4. En **Render** (backend), configura:
   ```
   CORS_ALLOWED_ORIGINS=https://<tu-app>.netlify.app,http://localhost:4200
   ```

La app en producción llama a `/api` (mismo origen); Netlify reenvía al backend en Render.

## Estructura

```
src/app/
├── core/           servicios HTTP, guards, interceptors
├── shared/         layouts, models, components
└── features/       landing, auth, onboarding, patient, doctor, institution
```

## Roles

| Rol | Ruta tras login |
|-----|-----------------|
| PATIENT | `/paciente/dashboard` |
| DOCTOR | `/medico/dashboard` |
| INSTITUTION_ADMIN | `/admin/dashboard` |

## Documentación

- [docs/arquitectura.md](docs/arquitectura.md) — HU01–HU24
- [docs/guia-flujo-desarrollo.md](docs/guia-flujo-desarrollo.md) — flujo dev + deploy
