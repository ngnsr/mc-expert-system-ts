import { Concept } from "./Concept";

export class Item extends Concept {
  isBlock: boolean;

  constructor(id: string, name: string, isBlock: boolean) {
    super(id, name);
    this.isBlock = isBlock;
  }
}
