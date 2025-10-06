import { Recipe } from "../models/Recipe";
import { Concept } from "../models/Concept";
import { Item } from "../models/Item";
import { Relation } from "../models/Relation";

export class ExpertSystem {
  private recipes: Recipe[];
  private concepts: Map<string, Concept> = new Map(); // Store all concepts by ID
  private relations: Relation[] = []; // Store all relations

  constructor(recipes: Recipe[], initialItems: Item[]) {
    this.recipes = recipes.filter(
      (r) => r.result_id !== "minecraft:air" && Array.isArray(r.ingredients)
    );

    initialItems.forEach((item) => this.addConcept(item));
    this.initializeKnowledgeBase();
  }

  // --- Concept and Relation Management ---
  addConcept(concept: Concept) {
    this.concepts.set(concept.id, concept);
  }

  getConcept(id: string): Concept | undefined {
    return this.concepts.get(id);
  }

  addRelation(fromId: string, toId: string, type: string) {
    if (
      fromId === "minecraft:air" ||
      toId === "minecraft:air" ||
      !this.concepts.has(fromId) ||
      !this.concepts.has(toId)
    )
      return;
    this.relations.push(new Relation(fromId, toId, type));
  }

  // --- Knowledge Base Initialization ---
  // src/expert/ExpertSystem.ts - метод initializeKnowledgeBase()

  private initializeKnowledgeBase() {
    // ============================================================
    // РІВЕНЬ 0 (корінь) - 1 клас
    // ============================================================
    this.addConcept(new Concept("game_element", "Game Element"));

    // ============================================================
    // РІВЕНЬ 1 - 2 класи
    // ============================================================
    this.addConcept(new Concept("tangible_element", "Tangible Element"));
    this.addConcept(new Concept("abstract_concept", "Abstract Concept"));

    // ============================================================
    // РІВЕНЬ 2 - 7 класів
    // ============================================================
    // Tangible Elements:
    this.addConcept(new Concept("item_concept", "Item Concept"));
    this.addConcept(new Concept("block_concept", "Block Concept"));
    this.addConcept(new Concept("entity_concept", "Entity Concept"));
    this.addConcept(new Concept("structure_concept", "Structure Concept")); // НОВИЙ

    // Abstract Concepts:
    this.addConcept(new Concept("recipe_type_concept", "Recipe Type Concept"));
    this.addConcept(new Concept("biome_concept", "Biome Concept")); // НОВИЙ
    this.addConcept(new Concept("mechanic_concept", "Game Mechanic Concept")); // НОВИЙ

    // ============================================================
    // РІВЕНЬ 3 - 15+ класів
    // ============================================================

    // --- Item Concept Subcategories (8 класів) ---
    this.addConcept(new Concept("tool_concept", "Tool Concept"));
    this.addConcept(new Concept("weapon_concept", "Weapon Concept"));
    this.addConcept(new Concept("armor_concept", "Armor Concept")); // НОВИЙ
    this.addConcept(new Concept("material_concept", "Material Concept"));
    this.addConcept(new Concept("food_item_concept", "Food Item Concept"));
    this.addConcept(new Concept("potion_concept", "Potion Concept")); // НОВИЙ
    this.addConcept(new Concept("decoration_concept", "Decoration Concept")); // НОВИЙ
    this.addConcept(
      new Concept("transportation_concept", "Transportation Concept")
    ); // НОВИЙ

    // --- Block Concept Subcategories (4 класи) ---
    this.addConcept(new Concept("ore_concept", "Ore Concept"));
    this.addConcept(
      new Concept("natural_block_concept", "Natural Block Concept")
    ); // НОВИЙ
    this.addConcept(
      new Concept("crafted_block_concept", "Crafted Block Concept")
    ); // НОВИЙ
    this.addConcept(
      new Concept("functional_block_concept", "Functional Block Concept")
    ); // НОВИЙ

    // --- Entity Concept Subcategories (3 класи) ---
    this.addConcept(new Concept("hostile_mob_concept", "Hostile Mob Concept")); // НОВИЙ
    this.addConcept(new Concept("passive_mob_concept", "Passive Mob Concept")); // НОВИЙ
    this.addConcept(new Concept("npc_concept", "NPC Concept")); // НОВИЙ

    // --- Recipe Type Subcategories (2 класи) ---
    this.addConcept(
      new Concept("crafting_recipe_type", "Crafting Recipe Type")
    );
    this.addConcept(
      new Concept("smelting_recipe_type", "Smelting Recipe Type")
    );

    // --- Tool Concept Subcategories (можна додати ще підкатегорії) ---
    this.addConcept(new Concept("mining_tool_concept", "Mining Tool Concept")); // НОВИЙ
    this.addConcept(
      new Concept("farming_tool_concept", "Farming Tool Concept")
    );

    // ============================================================
    // ВІДНОШЕННЯ IS_A (ієрархія наслідування)
    // ============================================================

    // Рівень 0 -> 1
    this.addRelation("tangible_element", "game_element", "is_a");
    this.addRelation("abstract_concept", "game_element", "is_a");

    // Рівень 1 -> 2
    this.addRelation("item_concept", "tangible_element", "is_a");
    this.addRelation("block_concept", "tangible_element", "is_a");
    this.addRelation("entity_concept", "tangible_element", "is_a");
    this.addRelation("structure_concept", "tangible_element", "is_a");
    this.addRelation("recipe_type_concept", "abstract_concept", "is_a");
    this.addRelation("biome_concept", "abstract_concept", "is_a");
    this.addRelation("mechanic_concept", "abstract_concept", "is_a");

    // Рівень 2 -> 3 (Item subcategories)
    this.addRelation("tool_concept", "item_concept", "is_a");
    this.addRelation("weapon_concept", "item_concept", "is_a");
    this.addRelation("armor_concept", "item_concept", "is_a");
    this.addRelation("material_concept", "item_concept", "is_a");
    this.addRelation("food_item_concept", "item_concept", "is_a");
    this.addRelation("potion_concept", "item_concept", "is_a");
    this.addRelation("decoration_concept", "item_concept", "is_a");
    this.addRelation("transportation_concept", "item_concept", "is_a");

    // Рівень 2 -> 3 (Block subcategories)
    this.addRelation("ore_concept", "block_concept", "is_a");
    this.addRelation("natural_block_concept", "block_concept", "is_a");
    this.addRelation("crafted_block_concept", "block_concept", "is_a");
    this.addRelation("functional_block_concept", "block_concept", "is_a");

    // Рівень 2 -> 3 (Entity subcategories)
    this.addRelation("hostile_mob_concept", "entity_concept", "is_a");
    this.addRelation("passive_mob_concept", "entity_concept", "is_a");
    this.addRelation("npc_concept", "entity_concept", "is_a");

    // Рівень 2 -> 3 (Recipe subcategories)
    this.addRelation("crafting_recipe_type", "recipe_type_concept", "is_a");
    this.addRelation("smelting_recipe_type", "recipe_type_concept", "is_a");

    // Рівень 3 -> 4 (Tool subcategories)
    this.addRelation("mining_tool_concept", "tool_concept", "is_a");
    this.addRelation("farming_tool_concept", "tool_concept", "is_a");

    // ============================================================
    // КАТЕГОРИЗАЦІЯ РЕАЛЬНИХ ПРЕДМЕТІВ (is_a)
    // ============================================================
    this.concepts.forEach((concept) => {
      if (concept instanceof Item) {
        // Базова категоризація: block vs item
        if (concept.isBlock) {
          this.addRelation(concept.id, "block_concept", "is_a");
        } else {
          this.addRelation(concept.id, "item_concept", "is_a");
        }

        // Детальна категоризація інструментів
        if (concept.id.includes("_pickaxe") || concept.id.includes("_shovel")) {
          this.addRelation(concept.id, "mining_tool_concept", "is_a");
        } else if (concept.id.includes("_axe") || concept.id.includes("_hoe")) {
          this.addRelation(concept.id, "farming_tool_concept", "is_a");
        } else if (
          concept.id.includes("shears") ||
          concept.id.includes("flint_and_steel")
        ) {
          this.addRelation(concept.id, "tool_concept", "is_a");
        }

        // Зброя
        if (
          concept.id.includes("_sword") ||
          concept.id.includes("bow") ||
          concept.id.includes("crossbow")
        ) {
          this.addRelation(concept.id, "weapon_concept", "is_a");
        }

        // Броня
        if (
          concept.id.includes("_helmet") ||
          concept.id.includes("_chestplate") ||
          concept.id.includes("_leggings") ||
          concept.id.includes("_boots")
        ) {
          this.addRelation(concept.id, "armor_concept", "is_a");
        }

        // Їжа
        if (
          concept.id.includes("apple") ||
          concept.id.includes("bread") ||
          concept.id.includes("porkchop") ||
          concept.id.includes("beef") ||
          concept.id.includes("chicken") ||
          concept.id.includes("carrot") ||
          concept.id.includes("potato")
        ) {
          this.addRelation(concept.id, "food_item_concept", "is_a");
        }

        // Зілля
        if (
          concept.id.includes("potion") ||
          concept.id.includes("splash_potion")
        ) {
          this.addRelation(concept.id, "potion_concept", "is_a");
        }

        // Транспорт
        if (concept.id.includes("boat") || concept.id.includes("minecart")) {
          this.addRelation(concept.id, "transportation_concept", "is_a");
        }

        // Декорації
        if (
          concept.id.includes("painting") ||
          concept.id.includes("flower") ||
          concept.id.includes("banner") ||
          concept.id.includes("carpet")
        ) {
          this.addRelation(concept.id, "decoration_concept", "is_a");
        }

        // Руди
        if (concept.id.includes("_ore")) {
          this.addRelation(concept.id, "ore_concept", "is_a");
        }

        // Природні блоки
        if (
          concept.id.includes("stone") ||
          concept.id.includes("dirt") ||
          concept.id.includes("grass") ||
          concept.id.includes("sand") ||
          concept.id.includes("gravel") ||
          concept.id.includes("wood")
        ) {
          this.addRelation(concept.id, "natural_block_concept", "is_a");
        }

        // Функціональні блоки
        if (
          concept.id.includes("furnace") ||
          concept.id.includes("crafting_table") ||
          concept.id.includes("chest") ||
          concept.id.includes("anvil") ||
          concept.id.includes("enchanting_table")
        ) {
          this.addRelation(concept.id, "functional_block_concept", "is_a");
        }

        // Матеріали
        if (
          concept.id.includes("_ingot") ||
          concept.id.includes("stick") ||
          concept.id.includes("string") ||
          concept.id.includes("leather") ||
          concept.id.includes("_plank")
        ) {
          this.addRelation(concept.id, "material_concept", "is_a");
        }
      }
    });

    // ============================================================
    // ВІДНОШЕННЯ PART_OF (композиція з рецептів)
    // ============================================================
    this.recipes.forEach((recipe) => {
      // Пропускаємо air
      if (recipe.result_id === "minecraft:air") return;

      // Додаємо результат як концепт
      if (!this.concepts.has(recipe.result_id)) {
        this.addConcept(
          new Item(
            recipe.result_id,
            recipe.result_id.split(":")[1].replace(/_/g, " "),
            false
          )
        );
      }

      // Додаємо рецепт як концепт
      this.addConcept(
        new Concept(recipe.id, `${recipe.type} recipe for ${recipe.result_id}`)
      );
      this.addRelation(recipe.id, recipe.result_id, "produces");

      // Інгредієнти (пропускаємо air)
      recipe.ingredients.forEach((ingredientId) => {
        if (ingredientId === "minecraft:air") return;

        if (!this.concepts.has(ingredientId)) {
          this.addConcept(
            new Item(
              ingredientId,
              ingredientId.split(":")[1].replace(/_/g, " "),
              false
            )
          );
        }
        this.addRelation(ingredientId, recipe.result_id, "part_of");
      });

      // Категоризація рецептів
      if (recipe.type === "crafting") {
        this.addRelation(recipe.id, "crafting_recipe_type", "is_a");
      } else if (
        recipe.type === "smelting" ||
        recipe.type === "blasting" ||
        recipe.type === "smoking" ||
        recipe.type === "campfire_cooking"
      ) {
        this.addRelation(recipe.id, "smelting_recipe_type", "is_a");
      }

      // Додаємо рецепт як концепт
      this.addConcept(
        new Concept(recipe.id, `${recipe.type} recipe for ${recipe.result_id}`)
      );
      this.addRelation(recipe.id, recipe.result_id, "produces");
    });

    // ============================================================
    // ВІДНОШЕННЯ USED_FOR (третє відношення - використання)
    // ============================================================
    // Приклади використання предметів
    this.addRelation(
      "minecraft:iron_pickaxe",
      "minecraft:diamond_ore",
      "used_for"
    );
    this.addRelation(
      "minecraft:diamond_pickaxe",
      "minecraft:obsidian",
      "used_for"
    );
    this.addRelation("minecraft:axe", "minecraft:oak_log", "used_for");
    this.addRelation("minecraft:sword", "hostile_mob_concept", "used_for");
    this.addRelation("minecraft:hoe", "minecraft:farmland", "used_for");
    this.addRelation("minecraft:shears", "minecraft:wool", "used_for");

    // ============================================================
    // ДОДАТКОВІ ПРИКЛАДИ PART_OF (ручні зв'язки)
    // ============================================================
    // Блоки та їх компоненти
    this.addRelation("minecraft:iron_ingot", "minecraft:iron_block", "part_of");
    this.addRelation("minecraft:gold_ingot", "minecraft:gold_block", "part_of");
    this.addRelation("minecraft:diamond", "minecraft:diamond_block", "part_of");

    // Інструменти та їх компоненти (якщо не з рецептів)
    this.addRelation("minecraft:stick", "minecraft:wooden_pickaxe", "part_of");
    this.addRelation("minecraft:stick", "minecraft:wooden_sword", "part_of");
    this.addRelation(
      "minecraft:iron_ingot",
      "minecraft:iron_pickaxe",
      "part_of"
    );
    this.addRelation("minecraft:diamond", "minecraft:diamond_sword", "part_of");
  }

  findRecipesByResult(itemName: string): Recipe[] {
    return this.recipes.filter((r) => r.result_id === itemName);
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
    if (depth > 10 || visited.has(target)) return [target];
    visited.add(target);

    const recipe = this.findRecipesByResult(target)[0];
    if (!recipe) return [target];

    const path: string[] = [];
    for (const ingredient of recipe.ingredients) {
      if (ingredient === "minecraft:air") continue;

      // Only recurse if there is a recipe for the ingredient
      if (this.findRecipesByResult(ingredient).length) {
        const subPath = this.getCraftingPath(ingredient, depth + 1, visited);
        path.push(...subPath);
      } else {
        // Base ingredient
        path.push(ingredient);
      }
    }

    return [...new Set([...path, target])];
  }

  /**
   * Checks if two concepts are related through a chain of 'is_a' or 'part_of' relations.
   */
  areConceptsRelated(
    fromId: string,
    toId: string,
    visited: Set<string> = new Set(),
    relationTypes: string[] = ["is_a", "part_of"]
  ): boolean {
    if (fromId === toId) return true;
    if (visited.has(fromId)) return false;
    visited.add(fromId);

    const outgoingRelations = this.relations.filter(
      (r) => r.from === fromId && relationTypes.includes(r.type)
    );

    for (const relation of outgoingRelations) {
      if (this.areConceptsRelated(relation.to, toId, visited)) {
        return true;
      }
    }

    return false;
  }

  /**
   * Finds all concepts that are "is_a" type of a given concept (e.g., all tools).
   */
  findAllIsA(parentConceptId: string): Concept[] {
    const results: Concept[] = [];
    const queue: string[] = [parentConceptId];
    const visited: Set<string> = new Set();

    while (queue.length > 0) {
      const currentId = queue.shift()!;
      if (visited.has(currentId)) continue;
      visited.add(currentId);

      // Find all concepts that 'is_a' currentId
      const children = this.relations
        .filter((r) => r.to === currentId && r.type === "is_a")
        .map((r) => r.from);

      for (const childId of children) {
        const childConcept = this.getConcept(childId);
        // Ensure we don't add abstract concepts like "item_concept" unless specifically asked,
        // and only add unique ones.
        if (
          childConcept &&
          childId !== parentConceptId &&
          !results.some((c) => c.id === childId)
        ) {
          results.push(childConcept);
        }
        queue.push(childId); // Continue down the hierarchy
      }
    }
    return results;
  }

  /**
   * Finds the immediate parents of a concept based on a relation type (e.g., "is_a" parent).
   */
  findParents(conceptId: string, relationType: string): Concept[] {
    return this.relations
      .filter((r) => r.from === conceptId && r.type === relationType)
      .map((r) => this.getConcept(r.to))
      .filter((c): c is Concept => c !== undefined);
  }

  /**
   * Finds the immediate children of a concept based on a relation type (e.g., "is_a" children).
   */
  findChildren(conceptId: string, relationType: string): Concept[] {
    return this.relations
      .filter((r) => r.to === conceptId && r.type === relationType)
      .map((r) => this.getConcept(r.from))
      .filter((c): c is Concept => c !== undefined);
  }

  /**
   * Finds all components that are part_of a given concept (recursively).
   */
  findAllPartsOf(
    conceptId: string,
    visited: Set<string> = new Set()
  ): Concept[] {
    if (visited.has(conceptId)) return [];
    visited.add(conceptId);

    const parts: Concept[] = [];
    const relations = this.relations.filter(
      (r) => r.to === conceptId && r.type === "part_of"
    );

    for (const relation of relations) {
      const partConcept = this.getConcept(relation.from);
      if (partConcept) {
        parts.push(partConcept);
        // Recursively find parts of this part
        parts.push(...this.findAllPartsOf(relation.from, visited));
      }
    }
    return [...new Set(parts)]; // Return unique parts
  }

  /**
   * Finds all concepts that a given concept is a part_of (e.g., what items contain wood planks).
   */
  findAllComposites(
    conceptId: string,
    visited: Set<string> = new Set()
  ): Concept[] {
    if (visited.has(conceptId)) return [];
    visited.add(conceptId);

    const composites: Concept[] = [];
    const relations = this.relations.filter(
      (r) => r.from === conceptId && r.type === "part_of"
    );

    for (const relation of relations) {
      const composite = this.getConcept(relation.to);
      if (composite) {
        composites.push(composite);
        composites.push(...this.findAllComposites(relation.to, visited));
      }
    }
    return [...new Set(composites)];
  }
}
