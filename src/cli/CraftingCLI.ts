import inquirer from "inquirer";
import { ExpertSystem } from "../expert/ExpertSystem";

export class CraftingCLI {
  private expert: ExpertSystem;

  constructor(expert: ExpertSystem) {
    this.expert = expert;
  }

  async start() {
    console.log("🧠 Welcome to the Minecraft Expert System CLI!");
    console.log("Type commands like:");
    console.log("- how to craft minecraft:iron_pickaxe");
    console.log("- what can i make using minecraft:iron_ingot");
    console.log("- exit\n");

    while (true) {
      const { query } = await inquirer.prompt([
        {
          type: "input",
          name: "query",
          message: ">",
        },
      ]);

      const lower = query.trim().toLowerCase();
      if (lower === "exit" || lower === "quit") {
        console.log("👋 Goodbye!");
        break;
      }

      if (lower.startsWith("how to craft ")) {
        const item = lower.replace("how to craft ", "").trim();
        const path = this.expert.getCraftingPath(item);
        if (path.length <= 1) {
          console.log(`❌ No recipe found for ${item}`);
        } else {
          console.log(`🧩 Crafting path for ${item}:`);
          console.log(path.join(" -> "));
        }
      } else if (
        lower.startsWith("what can i make using ") ||
        lower.startsWith("what can i craft using ")
      ) {
        const item = lower
          .replace("what can i make using ", "")
          .replace("what can i craft using ", "")
          .trim();
        const recipes = this.expert.findRecipesUsing(item);
        if (recipes.length === 0) {
          console.log(`❌ No recipes found using ${item}`);
        } else {
          console.log(`🪓 You can craft using ${item}:`);
          recipes.forEach((r) => console.log(`- ${r.result_id}`));
        }
      } else {
        console.log("❓ Unknown command. Try:");
        console.log("- how to craft minecraft:diamond_pickaxe");
        console.log("- what can i make using minecraft:iron_ingot");
        console.log("- exit");
      }

      console.log("");
    }
  }
}
