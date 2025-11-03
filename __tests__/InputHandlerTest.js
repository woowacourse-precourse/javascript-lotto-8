// __tests__/InputHandlerTest.js
import InputHandler from "../src/InputHandler.js";
import { Console } from "@woowacourse/mission-utils";

const mockReadLine = (inputs) => {
  let i = 0;
  jest.spyOn(Console, "readLine").mockImplementation(() => inputs[i++]);
};
const mockPrint = () =>
  jest.spyOn(Console, "print").mockImplementation(() => {});

describe("입력 핸들러 예외 테스트", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test("구입 금액이 숫자가 아니면 예외가 발생한다.", () => {
    mockPrint();
    mockReadLine(["invalid"]);
    const handler = new InputHandler();
    expect(() => handler.insertPurchaseAmount()).toThrow("[ERROR]");
  });

  test("구입 금액이 1,000원 단위가 아니면 예외가 발생한다.", () => {
    mockPrint();
    mockReadLine(["2500"]);
    const handler = new InputHandler();
    expect(() => handler.insertPurchaseAmount()).toThrow("[ERROR]");
  });

  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    mockPrint();
    mockReadLine(["1,2,3,4,5,5"]);
    const handler = new InputHandler();
    expect(() => handler.insertLottoNumbers()).toThrow("[ERROR]");
  });

  test("로또 번호가 6개가 아니면 예외가 발생한다.", () => {
    mockPrint();
    mockReadLine(["1,2,3,4,5"]);
    const handler = new InputHandler();
    expect(() => handler.insertLottoNumbers()).toThrow("[ERROR]");
  });

  test("로또 번호가 1~45 범위가 아니면 예외가 발생한다.", () => {
    mockPrint();
    mockReadLine(["0,2,3,4,5,46"]);
    const handler = new InputHandler();
    expect(() => handler.insertLottoNumbers()).toThrow("[ERROR]");
  });
});
