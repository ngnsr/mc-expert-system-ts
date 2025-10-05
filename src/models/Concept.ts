// src/models/Concept.ts
export class Concept {
  constructor(
    public id: string, // e.g., "minecraft:stone"
    public name: string // e.g., "Stone"
  ) {}
}

// Example specific concept types (interfaces or classes inheriting from Concept)
// These don't need to be full classes if they primarily serve as categories
export interface GameElement extends Concept {}
export interface TangibleElement extends Concept {}
export interface AbstractConcept extends Concept {}
export interface BlockConcept extends Concept {}
export interface EntityConcept extends Concept {}
export interface RecipeTypeConcept extends Concept {}
export interface ToolConcept extends Concept {}
export interface MaterialConcept extends Concept {}
// ... more interfaces as needed for the hierarchy
