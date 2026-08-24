export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface ProductQuery {
  id?: string;
  sort?: "featured" | "price-low" | "price-high" | "rating";
  category?: string;
  limit?: number;
  q?: string;
}
