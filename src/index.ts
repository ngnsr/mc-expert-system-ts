import fs from "fs";
import path from "path";
import { ExpertSystem } from "./expert/ExpertSystem";
import { Recipe } from "./models/Recipe";
import { CraftingCLI } from "./cli/CraftingCLI";

const dataPath = path.join(__dirname, "data", "recipes.json");
const rawData = fs.readFileSync(dataPath, "utf-8");
const data = JSON.parse(rawData);
const recipes: Recipe[] = data.recipes;

const expert = new ExpertSystem(recipes);
const cli = new CraftingCLI(expert);

cli.start();
