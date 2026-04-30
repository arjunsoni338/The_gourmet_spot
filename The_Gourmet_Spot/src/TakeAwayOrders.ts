import { Order } from "./Order";

export class TakeAwayOrder extends Order {
  calculateTotal(): number {
    return this.items.reduce(
      (sum, item) => sum + item.price,
      0
    );
  }
}
