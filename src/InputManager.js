import { Console } from "@woowacourse/mission-utils";
import { Validator } from "./Validator.js";

export class InputManager {
  static async readInputNumber(msg) {
    const inputStr = await Console.readLineAsync(`${msg}`);
    Validator.validateNumber(inputStr);
    return Number(inputStr.trim());
  }

  static async readInputNumberWithComma(msg) {
    const input = await Console.readLineAsync(`${msg}`);
    input.split(",").forEach((numStr) => Validator.validateNumber(numStr));
    return input.split(",").map((numStr) => Number(numStr.trim()));
  }
}
