import * as readline from "readline";
import { Inventory } from "./Inventory";
import { Menu } from "./Menu";
import { Order } from "./Order";
import { DineInOrder } from "./DineInOrder";
import { InvalidOptionError, AuthenticationError } from "./CustomErrors";
import { TakeAwayOrder } from "./TakeAwayOrders";


const userInputInterface = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const inventory: Inventory= new Inventory();
const menu: Menu = new Menu();
const order: Order = new DineInOrder();

const STAFF_PASSWORD:string = "admin123";

function canPrepareAnyItem(): boolean {
  return menu.items.some(item =>
    inventory.getMissingIngredients(item.ingredients).length === 0
  );
}

function mainMenu(): void {
  const canOrder:boolean = canPrepareAnyItem();

  console.log(`
The Gourmet Spot
1. Show Menu
2. Place Order ${canOrder ? "" : "(DISABLED)"}
3. Show Inventory
4. Restock Inventory (Staff Only)
5. Exit
  `);

  if (!canOrder) {
    console.log("Kitchen is restocking, see you next time.\n");
  }

  userInputInterface.question("Choose option: ", (choice) => {
    try {
      switch (choice) {
        case "1":
          menu.showMenu(inventory);
          mainMenu();
          break;

        case "2":
          if (!canOrder) {
            console.log("Ordering is currently unavailable. Kitchen is restocking.\n");
            mainMenu();
            break;
          }
          placeOrder();
          break;

        case "3":
          inventory.showInventory();
          mainMenu();
          break;

        case "4":
          authenticateStaff();
          break;

        case "5":
          console.log("Thank you!");
          userInputInterface.close();
          break;

        default:
          throw new InvalidOptionError();
      }
    } catch (error: unknown) {
  if (error instanceof InvalidOptionError) {
    console.error(error.message);
  } 
  else if (error instanceof AuthenticationError) {
    console.error(error.message);
  } 
  else {
    console.error("An unexpected error is happened");
  }
  mainMenu();
}
  });
}

function authenticateStaff(): void {
  userInputInterface.question("Enter staff password: ", (password) => {
    if (password !== STAFF_PASSWORD) {
      throw new AuthenticationError();
    }

    console.log("Access granted.");
    restockInventory();
  });
}

function placeOrder(): void {
  if (!canPrepareAnyItem()) {
    console.log("Kitchen is restocking, see you next time.\n");
    mainMenu();
    return;
  }

  menu.showMenu(inventory);

  userInputInterface.question("Enter item number (or 0 to finish order): ", (num) => {
    const choice = Number(num);

    if (choice === 0) {
      if (order.getItems().length === 0) {
        console.log("No items in order.");
      } else {
        console.log("\nOrder Summary:");
        order.getItems().forEach((item, index) => {
          console.log(`${index + 1}. ${item.name} - ₹${item.price}`);
        });

        console.log(`Final Bill (with tax): ₹${order.calculateTotal().toFixed(2)}\n`);
        order.clear();
      }

      mainMenu();
      return;
    }

    const item = menu.getItem(choice - 1);

    if (!item) {
      console.log("Invalid menu item");
      placeOrder();
      return;
    }

    const missing = inventory.getMissingIngredients(item.ingredients);

    if (missing.length > 0) {
      console.log(`${item.name} is OUT OF STOCK – ${missing.join(", ")} finished`);
      placeOrder();
      return;
    }

    order.addItem(item);
    inventory.useIngredients(item.ingredients);

    console.log(`${item.name} added to order`);
    console.log(`Current Total: ₹${order.calculateTotal().toFixed(2)}`);

    placeOrder();
  });
}

function restockInventory(): void {
  inventory.showInventory();

  userInputInterface.question("\nEnter ingredient name to restock: ", (itemName) => {
    if (!itemName.trim()) {
      console.log("Ingredient name cannot be empty");
      mainMenu();
      return;
    }

    userInputInterface.question("Enter quantity to add: ", (qty) => {
      const quantity = Number(qty);

      if (isNaN(quantity) || quantity <= 0) {
        console.log("Quantity must be a positive number");
        mainMenu();
        return;
      }

      inventory.addStock(itemName, quantity);

      console.log(`${quantity} units added to ${itemName}`);
      inventory.showInventory();

      mainMenu();
    });
  });
}

mainMenu();
