export class InvalidOptionError extends Error {

  constructor() {
    super("Invalid option selected");
    this.name = "InvalidOptionError";
  }
}

export class AuthenticationError extends Error {
  constructor() {
    super("Incorrect password. Access denied.");
    this.name = "AuthenticationError";
  }
}

export class FileReadError extends Error {
  constructor() {
    super("Failed to read file");
    this.name = "FileReadError";
  }
}

export class FileWriteError extends Error {
  constructor() {
    super("Failed to write file");
    this.name = "FileWriteError";
  }
}
export class EmptyOrderError extends Error {
  constructor() {
    super("Order cannot be empty");
    this.name = "EmptyOrderError";

  }
}

export class InvalidMenuItemError extends Error {
  constructor() {
    super("Invalid menu item");
    this.name = "InvalidMenuItemError";
  }
}

export class NegativePricingError extends Error {
  constructor() {
    super("Price cannot be negative");
    this.name = "NegativePricingError";
  }
}