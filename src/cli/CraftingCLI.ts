// src/cli/CraftingCLI.ts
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
    console.log("- is minecraft:diamond_pickaxe a tool_concept");
    console.log("- is minecraft:stick part_of minecraft:iron_pickaxe");
    console.log("- what are tools");
    console.log("- what is minecraft:crafting_table made of");
    console.log("- what contains minecraft:iron_ingot");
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
      } else if (lower.startsWith("is ")) {
        const parts = lower.split(" ");
        if (
          parts.length >= 4 &&
          parts[2] === "a" &&
          parts[4] === "tool_concept"
        ) {
          // Example: "is minecraft:diamond_pickaxe a tool_concept"
          const fromConceptId = parts[1];
          const toConceptId = parts[3]; // Should be "tool_concept" or similar
          const isRelated = this.expert.areConceptsRelated(
            fromConceptId,
            toConceptId
          );
          console.log(
            `🤔 Is '${fromConceptId}' related to '${toConceptId}'? ${isRelated ? "✅ Yes" : "❌ No"}`
          );
        } else if (
          parts.length >= 4 &&
          (parts[2] === "part_of" || parts[2] === "related_to")
        ) {
          // Example: "is minecraft:stick part_of minecraft:iron_pickaxe"
          const fromConceptId = parts[1];
          const toConceptId = parts[3];
          const isRelated = this.expert.areConceptsRelated(
            fromConceptId,
            toConceptId
          );
          console.log(
            `🤔 Is '${fromConceptId}' related to '${toConceptId}'? ${isRelated ? "✅ Yes" : "❌ No"}`
          );
        } else {
          console.log(
            "❓ Unknown 'is' command format. Try: 'is <concept1> related_to <concept2>'"
          );
        }
      } else if (lower.startsWith("what are ")) {
        const type = lower.replace("what are ", "").trim();
        const results = this.expert.findAllIsA(type);
        if (results.length === 0) {
          console.log(`❌ No concepts found that are '${type}'`);
        } else {
          console.log(`📦 Concepts that are '${type}':`);
          results.forEach((c) => console.log(`- ${c.name} (${c.id})`));
        }
      } else if (lower.startsWith("what is ") && lower.includes(" made of")) {
        const item = lower
          .replace("what is ", "")
          .replace(" made of", "")
          .trim();
        const parts = this.expert.findAllPartsOf(item);
        if (parts.length === 0) {
          console.log(
            `❌ No explicit parts found for '${item}' (or it's a base material)`
          );
        } else {
          console.log(`🧱 '${item}' is made of:`);
          parts.forEach((c) => console.log(`- ${c.name} (${c.id})`));
        }
      } else if (lower.startsWith("what contains ")) {
        const item = lower.replace("what contains ", "").trim();
        const composites = this.expert.findAllComposites(item);
        if (composites.length === 0) {
          console.log(`❌ '${item}' is not explicitly part of any known item.`);
        } else {
          console.log(`📦 '${item}' is used in or part of:`);
          composites.forEach((c) => console.log(`- ${c.name} (${c.id})`));
        }
      } else {
        console.log("❓ Unknown command. Try:");
        console.log("- how to craft minecraft:diamond_pickaxe");
        console.log("- what can i make using minecraft:iron_ingot");
        console.log("- is minecraft:stick part_of minecraft:iron_pickaxe");
        console.log("- what are tool_concept");
        console.log("- what is minecraft:crafting_table made of");
        console.log("- what contains minecraft:iron_ingot");
        console.log("- exit");
      }

      console.log("");
    }
  }
}
