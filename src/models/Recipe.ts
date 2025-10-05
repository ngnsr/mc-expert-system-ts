export interface Recipe {
  id: string;
  type: string;
  ingredients: string[];
  result_id: string;
  result_count: number;
  width?: number;
  height?: number;
  experience?: number;
  cooking_time?: number;
}
