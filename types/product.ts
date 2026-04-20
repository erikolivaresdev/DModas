export type Product = {
  id: string | number;
  name: string;
  slug: string;
  description: string | null;
  content: string | null;
  show_content: boolean | null;
  image_url: string | null;
  category_id: string | number | null;
  is_visible: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};
