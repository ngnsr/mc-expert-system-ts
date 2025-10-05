import { Recipe } from "../models/Recipe";

export class ExpertSystem {
  private recipes: Recipe[];

  constructor(recipes: Recipe[]) {
    this.recipes = recipes;
  }

  findRecipesByResult(itemName: string): Recipe[] {
    return this.recipes.filter((r) => r.result_id.includes(itemName));
  }

  findRecipesUsing(itemName: string): Recipe[] {
    return this.recipes.filter(
      (r) =>
        Array.isArray(r.ingredients) &&
        r.ingredients.some((i) => i.includes(itemName))
    );
  }

  getCraftingPath(
    target: string,
    depth = 0,
    visited = new Set<string>()
  ): string[] {
    if (depth > 10 || visited.has(target)) return [];
    visited.add(target);

    const recipe = this.findRecipesByResult(target)[0];
    if (!recipe) return [target];

    const path: string[] = [];

    for (const ingredient of recipe.ingredients) {
      path.push(...this.getCraftingPath(ingredient, depth + 1, visited));
    }

    path.push(target);
    return path;
  }
}
