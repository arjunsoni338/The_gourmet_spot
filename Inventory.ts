import * as path from "path";
import { FileService } from "./FileService";

export class Inventory {
  
  private inventoryPath = path.join(__dirname, "../Data/inventory.json");

  private stock: Record<string, number>;

  constructor() {
    this.stock = FileService.readJSON<Record<string, number>>(this.inventoryPath);
    this.normalizeStockKeys();
  }

  private normalizeKey(key: string): string {
    return key.trim().toLowerCase();
  }

  private normalizeStockKeys(): void {
    const normalized: Record<string, number> = {};

    for (const key in this.stock) {
      const cleanKey = this.normalizeKey(key);
      normalized[cleanKey] = (normalized[cleanKey] || 0) + this.stock[key];
    }

    this.stock = normalized;
    FileService.writeJSON(this.inventoryPath, this.stock);
  }

  checkAvailability(ingredients: Record<string, number>): boolean {
    for (const item in ingredients) {
      const key = this.normalizeKey(item);
      if (!this.stock[key] || this.stock[key] < ingredients[item]) {
        return false;
      }
    }
    return true;
  }

  getMissingIngredients(ingredients: Record<string, number>): string[] {
    const missing: string[] = [];

    for (const item in ingredients) {
      const key = this.normalizeKey(item);
      if (!this.stock[key] || this.stock[key] < ingredients[item]) {
        missing.push(key);
      }
    }

    return missing;
  }

  useIngredients(ingredients: Record<string, number>): void {
    for (const item in ingredients) {
      const key = this.normalizeKey(item);
      this.stock[key] -= ingredients[item];
    }

    FileService.writeJSON(this.inventoryPath, this.stock);
  }

  addStock(itemName: string, quantity: number): void {
    const key = this.normalizeKey(itemName);

    if (this.stock[key]) {
      this.stock[key] += quantity;
    } else {
      this.stock[key] = quantity;
    }

    FileService.writeJSON(this.inventoryPath, this.stock);
  }

  showInventory(): void {
    console.log("\nCurrent Inventory:");
    console.table(this.stock);
  }

  getAllItems(): string[] {
    return Object.keys(this.stock);
  }
}
