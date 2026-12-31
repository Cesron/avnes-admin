BEGIN;

ALTER TABLE university_students
  ADD COLUMN IF NOT EXISTS birth_date DATE,
  -- Ocho dígitos, sin código de país, espacios ni guiones.
  ADD COLUMN IF NOT EXISTS phone VARCHAR(8)
    CONSTRAINT university_students_phone_format CHECK (phone ~ '^[0-9]{8}$'),
  ADD COLUMN IF NOT EXISTS email VARCHAR(254),
  ADD COLUMN IF NOT EXISTS supporter VARCHAR(150),
  ADD COLUMN IF NOT EXISTS school_report_url TEXT,
  ADD COLUMN IF NOT EXISTS about TEXT;

ALTER TABLE university_students
  DROP CONSTRAINT IF EXISTS university_students_reason_valid,
  ADD CONSTRAINT university_students_reason_valid CHECK (status_reason IN (
    'personal', 'family', 'work', 'moved', 'changed_program', 'academic',
    'funded_by_others', 'other', 'unknown'
  ));

COMMIT;
