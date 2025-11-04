CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(150) NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('Administrador', 'Programador', 'Auditor')),
    correo VARCHAR(120) UNIQUE NOT NULL,
    contrasena TEXT NOT NULL,
    pais VARCHAR(120),
    creado_en TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS programadores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    pais_base VARCHAR(120),
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS auditores (
    id SERIAL PRIMARY KEY,
    anio INTEGER,
    nombre VARCHAR(150) NOT NULL,
    area_base VARCHAR(150),
    programador_id INTEGER REFERENCES programadores(id) ON DELETE SET NULL,
    pais VARCHAR(120),
    creado_en TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS configuracion (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(80) NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    activo BOOLEAN DEFAULT TRUE,
    UNIQUE (tipo, nombre)
);

CREATE TABLE IF NOT EXISTS igp_hallazgos (
    id SERIAL PRIMARY KEY,
    prioridad VARCHAR(50),
    fecha_hallazgo DATE NOT NULL,
    estado VARCHAR(50) NOT NULL CHECK (estado IN ('Hecho', 'En Proceso', 'Pendiente')),
    rutina_lean VARCHAR(150),
    area_usuario VARCHAR(150),
    responsable VARCHAR(150),
    descripcion_accion TEXT,
    area_problema VARCHAR(150),
    reportado_por VARCHAR(150),
    descripcion_problema TEXT NOT NULL,
    imagen_evidencia TEXT,
    plan_accion TEXT,
    comentarios TEXT,
    auditor_id INTEGER REFERENCES auditores(id) ON DELETE SET NULL,
    programador_id INTEGER REFERENCES programadores(id) ON DELETE SET NULL,
    creado_en TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reportes_subestandar (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(100) NOT NULL,
    puntaje_auditoria INTEGER,
    departamento VARCHAR(120),
    factor VARCHAR(120),
    puntaje_factor INTEGER,
    subfactor VARCHAR(120),
    puntaje_subfactor INTEGER,
    observaciones TEXT,
    usuario_reporte VARCHAR(120),
    fecha_reporte DATE NOT NULL,
    imagen_evidencia TEXT,
    auditor_id INTEGER REFERENCES auditores(id) ON DELETE SET NULL,
    cumplimiento NUMERIC(5,2) DEFAULT 0,
    nivel_riesgo VARCHAR(20),
    creado_en TIMESTAMP DEFAULT NOW()
);

-- Roles base
INSERT INTO configuracion (tipo, nombre, descripcion)
VALUES
    ('Estado', 'Hecho', 'Estado completado'),
    ('Estado', 'En Proceso', 'Estado en seguimiento'),
    ('Estado', 'Pendiente', 'Estado pendiente de acción'),
    ('TipoIGP', 'Auditoria Interna', NULL),
    ('Categoria', 'Seguridad', NULL),
    ('Categoria', 'Calidad', NULL)
ON CONFLICT DO NOTHING;

-- Usuario administrador por defecto (contraseña debe actualizarse manualmente)
INSERT INTO usuarios (nombre_completo, rol, correo, contrasena, pais)
VALUES ('Administrador Vitapro', 'Administrador', 'admin@vitapro.com', '$2a$10$1z2q3w4e5r6t7y8u9i0oO/qRz0gD9yvE4s46HoPazTA/gkGEXUXWa', 'Peru')
ON CONFLICT (correo) DO NOTHING;
