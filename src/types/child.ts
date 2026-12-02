export type Child = {
  id: string;
  name: string;
  gender: string;
  /** Calendar date in YYYY-MM-DD format. */
  birth_date: string;
  family_id: string | null;
  pamphlet_url: string | null;
  child_photo_url: string | null;
  notes: string | null;
  created_at: Date;
  updated_at: Date;
};
