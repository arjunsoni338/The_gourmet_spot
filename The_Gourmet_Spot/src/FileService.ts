import * as fs from "fs";
import {FileReadError , FileWriteError} from "./CustomErrors";

export class FileService {
  static readJSON<T>(filePath: string): T {
    try {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      throw new FileReadError();
    }
  }

  static writeJSON(filePath: string, data: unknown): void {
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    } catch (error) {
      throw new FileWriteError();
    }
  }
}
