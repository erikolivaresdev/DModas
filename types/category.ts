export type Category = {
  id: string | number;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  sort_order: number | null;
  created_at: string;
  updated_at: string;
};
