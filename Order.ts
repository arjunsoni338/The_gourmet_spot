import { MenuItem } from "./Menu";

export abstract class Order {
  protected items: MenuItem[] = [];

  addItem(item: MenuItem): void {
    this.items.push(item);
  }

  getItems(): MenuItem[] {
    return this.items;
  }

  clear(): void {
    this.items = [];
  }

  abstract calculateTotal(): number;
}
