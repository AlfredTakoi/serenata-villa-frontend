export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string | null;
  cover_image: string | null;
  category: string;
  tags?: string | null;
  author: string;
  status?: string;
  views: number;
  published_at: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
  related?: BlogPost[];
}

export interface BlogListResponse {
  success: boolean;
  data: BlogPost[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
  categories: string[];
}

export interface BlogDetailResponse {
  success: boolean;
  data: BlogPost;
  message?: string;
}
