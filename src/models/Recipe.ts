export interface Recipe {
  id: string;
  type: string;
  ingredients: string[]; // list of item IDs
  result_id: string;
  result_count: number;
  width?: number;
  height?: number;
}
