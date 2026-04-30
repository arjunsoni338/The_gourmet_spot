import { Order } from "./Order";

export class DineInOrder extends Order {
  private taxRate = 0.05;

  calculateTotal(): number {
    const subtotal = this.items.reduce(
      (sum, item) => sum + item.price,
      0
    );
    return subtotal + subtotal * this.taxRate;
  }
}
