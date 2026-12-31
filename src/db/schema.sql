-- ==========================================
-- AVNES Admin - Base de datos inicial (UUID)
-- ==========================================

-- Extensión para UUIDs
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Campo de perfil de la tabla administrada por Better Auth.
ALTER TABLE "user" ADD COLUMN IF NOT EXISTS phone VARCHAR(30);

-- ==========================================
-- Drop tables (solo desarrollo)
-- ==========================================
DROP TABLE IF EXISTS children_groups;
DROP TABLE IF EXISTS children;
DROP TABLE IF EXISTS groups;
DROP TABLE IF EXISTS mentors;
DROP TABLE IF EXISTS families;
DROP TABLE IF EXISTS clubs CASCADE;

-- ==========================================
-- Table: clubs
-- (puede quedarse SERIAL, pero lo paso a UUID por consistencia)
-- ==========================================
CREATE TABLE clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE
);

-- ==========================================
-- Table: mentors
-- ==========================================
CREATE TABLE mentors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100),
  user_id TEXT UNIQUE REFERENCES "user"(id) ON DELETE SET NULL
);

-- ==========================================
-- Table: groups
-- ==========================================
CREATE TABLE groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  club_id UUID NOT NULL REFERENCES clubs(id) ON DELETE RESTRICT,
  mentor_id UUID NOT NULL REFERENCES mentors(id) ON DELETE RESTRICT
);

-- ==========================================
-- Table: families
-- ==========================================
CREATE TABLE families (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Código penpal (ej: '0012')
  penpal_code CHAR(4) NOT NULL UNIQUE,

  -- Recursos compartidos
  family_biography_url TEXT,
  family_photo_url TEXT,
  history TEXT,

  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ==========================================
-- Table: children
-- ==========================================
CREATE TABLE children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  name VARCHAR(100) NOT NULL,
  gender CHAR(1) NOT NULL,
  birth_date DATE NOT NULL,

  -- Relación familiar (opcional)
  family_id UUID REFERENCES families(id) ON DELETE RESTRICT,

  -- Recursos individuales
  pamphlet_url TEXT,
  child_photo_url TEXT,
  notes TEXT,

  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ==========================================
-- Table: children_groups
-- ==========================================
CREATE TABLE children_groups (
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  active BOOLEAN DEFAULT TRUE,

  PRIMARY KEY (child_id, group_id)
);

-- ==========================================
-- Índices recomendados
-- ==========================================

-- Relaciones
CREATE INDEX idx_groups_club_id ON groups (club_id);
CREATE INDEX idx_groups_mentor_id ON groups (mentor_id);

CREATE INDEX idx_children_family_id ON children (family_id);

CREATE INDEX idx_children_groups_group_id ON children_groups (group_id);

-- Búsqueda frecuente por código penpal
CREATE UNIQUE INDEX idx_families_penpal_code ON families (penpal_code);

-- ==========================================
-- MÓDULO DE ACTIVIDADES Y ASISTENCIA
-- ==========================================

-- ==========================================
-- Drop tables (solo desarrollo)
-- ==========================================
DROP TABLE IF EXISTS attendances;
DROP TABLE IF EXISTS activity_occurrences;
DROP TABLE IF EXISTS activity_recurrences;
DROP TABLE IF EXISTS activity_groups;
DROP TABLE IF EXISTS activities CASCADE;

-- ==========================================
-- Table: activities
-- Define una actividad general (única o recurrente)
-- ==========================================
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  description TEXT,
  is_recurring BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ==========================================
-- Table: activity_groups
-- Relaciona actividades con uno o varios grupos
-- ==========================================
CREATE TABLE activity_groups (
  activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  PRIMARY KEY (activity_id, group_id)
);

-- ==========================================
-- Table: activity_recurrences
-- Define la regla de recurrencia de una actividad (opcional)
-- Una actividad solo puede tener una recurrencia
-- ==========================================
CREATE TABLE activity_recurrences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id UUID NOT NULL UNIQUE REFERENCES activities(id) ON DELETE CASCADE,
  frequency VARCHAR(20) NOT NULL,
  interval INT NOT NULL DEFAULT 1,
  days_of_week VARCHAR(50),
  start_date DATE NOT NULL,
  end_date DATE,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ==========================================
-- Table: activity_occurrences
-- Cada fecha concreta en la que ocurre una actividad
-- ==========================================
CREATE TABLE activity_occurrences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id UUID NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
  start_datetime TIMESTAMP NOT NULL,
  end_datetime TIMESTAMP NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'scheduled',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ==========================================
-- Table: attendances
-- Registro de asistencia por niño y por ocurrencia
-- ==========================================
CREATE TABLE attendances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  activity_occurrence_id UUID NOT NULL REFERENCES activity_occurrences(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL,
  notes TEXT,
  marked_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (child_id, activity_occurrence_id)
);

-- ==========================================
-- Índices - Módulo Actividades y Asistencia
-- ==========================================

-- activity_groups
CREATE INDEX idx_activity_groups_group_id ON activity_groups (group_id);

-- activity_occurrences
CREATE INDEX idx_activity_occurrences_activity_id ON activity_occurrences (activity_id);
CREATE INDEX idx_activity_occurrences_start_datetime ON activity_occurrences (start_datetime);

-- attendances
CREATE INDEX idx_attendances_child_id ON attendances (child_id);
CREATE INDEX idx_attendances_activity_occurrence_id ON attendances (activity_occurrence_id);

-- ==========================================
-- MÓDULO DE UNIVERSITARIOS
-- Mismas definiciones que las migraciones 2026-12-31-add-university-*.sql
-- ==========================================

-- Drop tables (solo desarrollo)
DROP TABLE IF EXISTS university_students;
DROP TABLE IF EXISTS universities;

CREATE TABLE universities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  acronym VARCHAR(20) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Sin distinguir mayúsculas ni acentos: "Pedagógica" y "pedagogica" son la misma.
CREATE UNIQUE INDEX universities_name_unique ON universities
  (regexp_replace(normalize(lower(name), NFD), U&'[\0300-\036f]', '', 'g'));
CREATE UNIQUE INDEX universities_acronym_unique ON universities
  (regexp_replace(normalize(lower(acronym), NFD), U&'[\0300-\036f]', '', 'g'));

CREATE TABLE university_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(5) NOT NULL
    CONSTRAINT university_students_code_unique UNIQUE
    CONSTRAINT university_students_code_format CHECK (code ~ '^U[0-9]{4}$'),
  name VARCHAR(100) NOT NULL,

  -- Enlaza con families.penpal_code cuando esa familia existe. No es una llave
  -- foránea: hay códigos válidos de familias que aún no están registradas.
  penpal_code CHAR(4)
    CONSTRAINT university_students_penpal_format CHECK (penpal_code ~ '^[0-9]{4}$'),

  university_id UUID NOT NULL
    CONSTRAINT university_students_university_fk
    REFERENCES universities(id) ON DELETE RESTRICT,
  career VARCHAR(150) NOT NULL,
  expected_graduation_year SMALLINT NOT NULL
    CONSTRAINT university_students_year_range
    CHECK (expected_graduation_year BETWEEN 2000 AND 2100),

  status VARCHAR(20) NOT NULL DEFAULT 'active'
    CONSTRAINT university_students_status_valid CHECK (status IN (
      'active', 'inactive', 'graduated', 'withdrew', 'not_eligible', 'unknown'
    )),
  status_reason VARCHAR(30)
    CONSTRAINT university_students_reason_valid CHECK (status_reason IN (
      'personal', 'family', 'work', 'moved', 'changed_program', 'academic',
      'funded_by_others', 'other', 'unknown'
    )),

  photo_url TEXT,
  comments TEXT,
  birth_date DATE,
  -- Ocho dígitos, sin código de país, espacios ni guiones.
  phone VARCHAR(8)
    CONSTRAINT university_students_phone_format CHECK (phone ~ '^[0-9]{8}$'),
  email VARCHAR(254),
  supporter VARCHAR(150),
  school_report_url TEXT,
  about TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

  -- El motivo es obligatorio en estos estados y no se guarda en los demás.
  CONSTRAINT university_students_reason_matches_status CHECK (
    (status IN ('inactive', 'not_eligible', 'unknown')) = (status_reason IS NOT NULL)
  )
);

CREATE INDEX idx_university_students_university_id
  ON university_students (university_id);
CREATE INDEX idx_university_students_penpal_code
  ON university_students (penpal_code);

-- Conserva el enlace cuando se corrige el código de una familia.
CREATE OR REPLACE FUNCTION sync_university_student_penpal_code()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE university_students SET penpal_code = NEW.penpal_code
  WHERE penpal_code = OLD.penpal_code;
  RETURN NULL;
END;
$$;

CREATE OR REPLACE TRIGGER families_sync_university_students
  AFTER UPDATE OF penpal_code ON families
  FOR EACH ROW WHEN (OLD.penpal_code IS DISTINCT FROM NEW.penpal_code)
  EXECUTE FUNCTION sync_university_student_penpal_code();

