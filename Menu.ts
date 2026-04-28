import * as path from "path";
import { FileService } from "./FileService";
import { Inventory } from "./Inventory";

export interface MenuItem {
  name: string;
  price: number;
  ingredients: Record<string, number>;
}

export class Menu {
  private menuPath = "../Data/Menu.json";
  items: MenuItem[];

  constructor() {
    this.items = FileService.readJSON<MenuItem[]>(this.menuPath);
  }

  showMenu(inventory: Inventory): void {
    console.log("\nMenu:");
    this.items.forEach((item, index) => {
      const missing = inventory.getMissingIngredients(item.ingredients);

      if (missing.length === 0) {
        console.log(`${index + 1}. ${item.name} - ₹${item.price}`);
      } else {
        console.log(
          `${index + 1}. ${item.name} - ₹${item.price} (OUT OF STOCK - ${missing.join(", ")} finished)`
        );
      }
    });
  }

  getItem(index: number): MenuItem {
    return this.items[index];
  }
}
