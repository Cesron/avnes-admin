BEGIN;

CREATE TABLE IF NOT EXISTS universities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(150) NOT NULL,
  acronym VARCHAR(20) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Sin distinguir mayúsculas ni acentos: "Pedagógica" y "pedagogica" son la misma.
CREATE UNIQUE INDEX IF NOT EXISTS universities_name_unique ON universities
  (regexp_replace(normalize(lower(name), NFD), U&'[\0300-\036f]', '', 'g'));
CREATE UNIQUE INDEX IF NOT EXISTS universities_acronym_unique ON universities
  (regexp_replace(normalize(lower(acronym), NFD), U&'[\0300-\036f]', '', 'g'));

CREATE TABLE IF NOT EXISTS university_students (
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
      'funded_by_others', 'other'
    )),

  photo_url TEXT,
  comments TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

  -- El motivo es obligatorio en estos estados y no se guarda en los demás.
  CONSTRAINT university_students_reason_matches_status CHECK (
    (status IN ('inactive', 'not_eligible', 'unknown')) = (status_reason IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS idx_university_students_university_id
  ON university_students (university_id);
CREATE INDEX IF NOT EXISTS idx_university_students_penpal_code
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

COMMIT;
