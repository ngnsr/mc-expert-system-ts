// src/expert/ExpertSystem.ts
import { Recipe } from "../models/Recipe";
// Corrected: Item is now imported from its own file
import {
  Concept,
  GameElement,
  BlockConcept,
  ToolConcept,
  MaterialConcept,
} from "../models/Concept";
import { Item } from "../models/Item"; // <--- Corrected import path for Item
import { Relation } from "../models/Relation";

export class ExpertSystem {
  private recipes: Recipe[];
  private concepts: Map<string, Concept> = new Map(); // Store all concepts by ID
  private relations: Relation[] = []; // Store all relations

  constructor(recipes: Recipe[], initialItems: Item[]) {
    this.recipes = recipes;

    // Initialize concepts with items
    initialItems.forEach((item) => this.addConcept(item));

    // Populate concepts and relations based on recipe data and predefined hierarchy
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
    if (this.concepts.has(fromId) && this.concepts.has(toId)) {
      this.relations.push(new Relation(fromId, toId, type));
    } else {
      // console.warn(`Skipping relation: One or both concepts not found (${fromId} ${type} ${toId})`);
    }
  }

  // --- Knowledge Base Initialization ---
  private initializeKnowledgeBase() {
    // 1. Add predefined hierarchy concepts (abstract and concrete)
    this.addConcept(new Concept("game_element", "Game Element"));
    this.addConcept(new Concept("tangible_element", "Tangible Element"));
    this.addConcept(new Concept("abstract_concept", "Abstract Concept"));
    this.addConcept(new Concept("item_concept", "Item Concept")); // Represents the category of all items
    this.addConcept(new Concept("block_concept", "Block Concept")); // Represents the category of all blocks
    this.addConcept(new Concept("entity_concept", "Entity Concept"));
    this.addConcept(new Concept("recipe_type_concept", "Recipe Type Concept"));
    this.addConcept(
      new Concept("crafting_recipe_type", "Crafting Recipe Type")
    );
    this.addConcept(
      new Concept("smelting_recipe_type", "Smelting Recipe Type")
    );
    this.addConcept(new Concept("tool_concept", "Tool Concept"));
    this.addConcept(new Concept("material_concept", "Material Concept"));
    this.addConcept(new Concept("food_item_concept", "Food Item Concept"));
    this.addConcept(new Concept("weapon_concept", "Weapon Concept"));
    this.addConcept(new Concept("ore_concept", "Ore Concept"));

    // 2. Add 'is_a' relations for the hierarchy (4 levels)
    // Level 0 -> Level 1
    this.addRelation("tangible_element", "game_element", "is_a");
    this.addRelation("abstract_concept", "game_element", "is_a");

    // Level 1 -> Level 2
    this.addRelation("item_concept", "tangible_element", "is_a");
    this.addRelation("block_concept", "tangible_element", "is_a");
    this.addRelation("entity_concept", "tangible_element", "is_a");
    this.addRelation("recipe_type_concept", "abstract_concept", "is_a");

    // Level 2 -> Level 3
    this.addRelation("tool_concept", "item_concept", "is_a");
    this.addRelation("weapon_concept", "item_concept", "is_a");
    this.addRelation("food_item_concept", "item_concept", "is_a");
    this.addRelation("material_concept", "item_concept", "is_a");
    this.addRelation("crafting_recipe_type", "recipe_type_concept", "is_a");
    this.addRelation("smelting_recipe_type", "recipe_type_concept", "is_a");
    this.addRelation("ore_concept", "block_concept", "is_a"); // Ores are blocks, but also materials when mined

    // Now, relate actual items/blocks to these categories
    this.concepts.forEach((concept) => {
      // General item/block categorization based on your data structure
      // A more sophisticated system would have explicit tags or item properties
      if (concept instanceof Item) {
        // <--- Corrected: Check if it's an instance of Item
        if (concept.isBlock) {
          this.addRelation(concept.id, "block_concept", "is_a");
        } else {
          this.addRelation(concept.id, "item_concept", "is_a");
        }

        // Further categorization (simplified example)
        if (
          concept.id.includes("_pickaxe") ||
          concept.id.includes("_axe") ||
          concept.id.includes("_shovel") ||
          concept.id.includes("_hoe")
        ) {
          this.addRelation(concept.id, "tool_concept", "is_a");
        } else if (concept.id.includes("_sword")) {
          this.addRelation(concept.id, "weapon_concept", "is_a");
        } else if (
          concept.id.includes("apple") ||
          concept.id.includes("bread") ||
          concept.id.includes("porkchop")
        ) {
          this.addRelation(concept.id, "food_item_concept", "is_a");
        } else if (concept.id.includes("_ore")) {
          this.addRelation(concept.id, "ore_concept", "is_a");
        }
      }
    });

    // 3. Add 'part_of' relations from recipes
    this.recipes.forEach((recipe) => {
      // Add the recipe result as a concept if not already present
      // We assume recipes only produce Items, so creating an Item concept here.
      if (!this.concepts.has(recipe.result_id)) {
        this.addConcept(
          new Item(
            recipe.result_id,
            recipe.result_id.split(":")[1].replace(/_/g, " "),
            false
          )
        ); // Placeholder name, assuming not a block for recipe result unless specified
      }

      // Ingredients are 'part_of' the result
      recipe.ingredients.forEach((ingredientId) => {
        // Ensure ingredient is a concept, assuming it's an Item
        if (!this.concepts.has(ingredientId)) {
          this.addConcept(
            new Item(
              ingredientId,
              ingredientId.split(":")[1].replace(/_/g, " "),
              false
            )
          ); // Placeholder name, assuming not a block unless specified
        }
        this.addRelation(ingredientId, recipe.result_id, "part_of");
      });

      // Also add relation for recipe type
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
      // Add the recipe itself as a concept for its ID
      this.addConcept(
        new Concept(recipe.id, `${recipe.type} recipe for ${recipe.result_id}`)
      );
      this.addRelation(recipe.id, recipe.result_id, "produces"); // New relation: a recipe produces an item
    });

    // Example of adding specific part_of relations not from recipes (e.g., more detailed item components)
    // this.addRelation("minecraft:iron_ingot", "minecraft:iron_block", "part_of");
    // this.addRelation("minecraft:stick", "minecraft:wooden_pickaxe", "part_of");
  }

  // --- Existing Recipe-based Queries (unchanged) ---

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
    if (depth > 10 || visited.has(target)) return [target]; // Return target if depth limit or visited to avoid infinite loops
    visited.add(target);

    const recipe = this.findRecipesByResult(target)[0];
    if (!recipe) return [target]; // If no recipe, it's a base ingredient

    const path: string[] = [];
    const ingredientPaths: string[][] = [];

    for (const ingredient of recipe.ingredients) {
      const subPath = this.getCraftingPath(
        ingredient,
        depth + 1,
        new Set(visited)
      ); // Pass a new Set for each branch
      if (subPath.length > 0) {
        ingredientPaths.push(subPath);
      } else {
        ingredientPaths.push([ingredient]); // If no sub-path, just add the ingredient
      }
    }

    // Combine paths, ensuring unique elements and correct order
    const flattenedIngredients = ingredientPaths.flat();
    const uniqueIngredients = [...new Set(flattenedIngredients)]; // Remove duplicates
    path.push(...uniqueIngredients.filter((item) => item !== target)); // Add unique ingredients that are not the target itself

    path.push(target); // Add the target item last for this step
    return path;
  }

  // --- New Expert System Queries ---

  /**
   * Checks if two concepts are related through a chain of 'is_a' or 'part_of' relations.
   * This is the core logic for your "собака" -> "шерсть" example.
   */
  areConceptsRelated(
    fromId: string,
    toId: string,
    visited: Set<string> = new Set()
  ): boolean {
    if (fromId === toId) return true;
    if (visited.has(fromId)) return false;
    visited.add(fromId);

    // Find all relations starting from 'fromId'
    const outgoingRelations = this.relations.filter((r) => r.from === fromId);

    for (const relation of outgoingRelations) {
      // We consider 'is_a' and 'part_of' for general relatedness
      if (
        relation.type === "is_a" ||
        relation.type === "part_of" ||
        relation.type === "produces"
      ) {
        if (this.areConceptsRelated(relation.to, toId, visited)) {
          return true;
        }
      }
    }

    // Also check relations where 'fromId' is the 'to' part of a 'part_of' relation
    // This allows traversing up the 'part_of' hierarchy (e.g., 'wool' part_of 'sheep')
    const incomingPartOfRelations = this.relations.filter(
      (r) => r.to === fromId && r.type === "part_of"
    );
    for (const relation of incomingPartOfRelations) {
      if (this.areConceptsRelated(relation.from, toId, visited)) {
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
      const compositeConcept = this.getConcept(relation.to);
      if (compositeConcept) {
        composites.push(compositeConcept);
        // Recursively find composites that contain this composite
        composites.push(...this.findAllComposites(relation.to, visited));
      }
    }
    return [...new Set(composites)]; // Return unique composites
  }
}
