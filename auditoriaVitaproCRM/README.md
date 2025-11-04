# Auditoría Vitapro CRM

Plataforma web empresarial para la gestión integral de auditorías IGP y reportes de actos subestándar con panel analítico, control de roles y exportación de datos.

## Arquitectura

- **Frontend**: React + Vite + TailwindCSS (con Recharts para visualizaciones)
- **Backend**: Node.js + Express + PostgreSQL (JWT para autenticación)
- **Almacenamiento de archivos**: sistema de archivos local (`public/uploads`)
- **Exportación/Importación**: SheetJS (xlsx)

```
auditoriaVitaproCRM/
 ├─ backend/
 │   ├─ controllers/      # Lógica de cada módulo (auth, IGP, reportes, etc.)
 │   ├─ routes/           # Definición de endpoints REST
 │   ├─ models/           # Consultas a PostgreSQL
 │   ├─ middleware/       # Autenticación, subida de archivos, errores
 │   ├─ services/         # Dashboards, históricos, exportaciones, importaciones
 │   ├─ utils/bootstrap.js# Inicialización (test DB + crea uploads)
 │   ├─ app.js            # Configuración de Express
 │   ├─ server.js         # Punto de entrada
 │   └─ database.js       # Pool de conexión a PostgreSQL
 ├─ frontend/
 │   ├─ src/              # Aplicación React (páginas, componentes, hooks, contextos)
 │   ├─ index.html        # Entrada Vite
 │   └─ tailwind.config.js
 ├─ database/
 │   └─ schema.sql        # DDL y datos iniciales
 ├─ public/uploads/       # Evidencias y archivos importados
 ├─ package.json          # Workspace con scripts globales
 └─ README.md
```

## Requisitos

- Node.js 18+
- PostgreSQL 14+

## Configuración rápida

```bash
cd auditoriaVitaproCRM
npm run setup

# Configurar variables de entorno
cp backend/.env.example backend/.env
```

Edite `backend/.env` con su cadena de conexión PostgreSQL y un `JWT_SECRET` seguro.

Ejecute el script SQL del esquema:

```bash
psql <database_url> -f database/schema.sql
```

## Scripts principales

```bash
# Inicia backend (http://localhost:5000) y frontend (http://localhost:5173)
npm run dev

# Solo backend
npm run start --workspace backend

# Solo frontend
npm run dev --workspace frontend

# Construir bundle del frontend
npm run build

# Linter de la UI
npm run lint
```

## Autenticación y roles

- JWT emitidos por `/api/auth/login`. Incluya el token en `Authorization: Bearer` para consumir la API.
- Roles disponibles: `Administrador`, `Programador`, `Auditor`.
  - Los administradores gestionan usuarios, configuración global y exportaciones masivas.
  - Los programadores asignan áreas y dan seguimiento a IGP.
  - Los auditores registran hallazgos y reportes con evidencia.

El archivo `database/schema.sql` crea un usuario administrador inicial (`admin@vitapro.com`) con contraseña hash placeholder (`changeme`). Actualice la contraseña mediante `/api/auth/:id/reset-password` o directamente en base de datos.

## Características clave

- Panel gerencial con métricas de cumplimiento, gráficos de estado y distribución por áreas/tipos.
- Registro completo de IGP con subida de imágenes/PDF, plan de acción y comentarios.
- Reportes de actos subestándar con cálculo automático de cumplimiento y semáforos de riesgo.
- Historial consolidado con filtros por fechas, auditor/programador, país y exportación Excel/CSV.
- Gestión de auditores/programadores y configuración de catálogos (países, categorías, estados, etc.).
- Importación masiva desde Excel para auditores, programadores, IGP y reportes subestándar.
- Diseño responsive con modo oscuro y navegación lateral.

## Endpoints principales (API)

- `POST /api/auth/login` – Autenticación.
- `GET /api/dashboard` – Métricas dinámicas.
- `CRUD /api/auditors`, `/api/programmers`, `/api/igp`, `/api/substandard`, `/api/config`.
- `GET /api/history` y `/api/history/export` – Histórico consolidado y exportaciones.
- `POST /api/import/*` – Importaciones (auditores, programadores, igp, subestandar).

## Pruebas y despliegue

- Ejecute `npm run lint` para validar el frontend.
- Configure un servicio de proceso (PM2, systemd, Render) para `backend/server.js` y despliegue el frontend estático (Vercel, Netlify, S3).
- Ajuste `frontend/vite.config.js` para apuntar a la URL productiva del backend si se hospedan en dominios distintos.

## Próximos pasos sugeridos

- Integrar almacenamiento cloud (Supabase/Firebase) para evidencias en producción.
- Añadir notificaciones por correo corporativo en nuevos hallazgos críticos.
- Automatizar pruebas E2E (Playwright/Cypress) para flujos críticos.

---

Desarrollado para el equipo de Auditoría Vitapro, alineado con la identidad corporativa y necesidades operativas de seguimiento.
