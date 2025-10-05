// src/index.ts
import fs from "fs";
import path from "path";
import { ExpertSystem } from "./expert/ExpertSystem";
import { Recipe } from "./models/Recipe";
import { Item } from "./models/Item"; // Import Item
import { CraftingCLI } from "./cli/CraftingCLI";

// Assuming your JSON structure has "items" and "recipes" at the root
interface MinecraftData {
  items: Item[];
  recipes: Recipe[];
}

const dataPath = path.join(__dirname, "data", "recipes.json"); // Adjust path if needed
const rawData = fs.readFileSync(dataPath, "utf-8");
const data: MinecraftData = JSON.parse(rawData);

// Ensure your item data matches the Item interface
const initialItems: Item[] = data.items.map(
  (itemData) => new Item(itemData.id, itemData.name, itemData.isBlock)
);
const recipes: Recipe[] = data.recipes;

const expert = new ExpertSystem(recipes, initialItems);
const cli = new CraftingCLI(expert);

cli.start();
