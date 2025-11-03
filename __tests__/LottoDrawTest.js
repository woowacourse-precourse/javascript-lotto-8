import { Draw } from "../src/models/index.js";
import { ERRORS } from "../src/constants/index.js";

describe("LottoDraw 테스트", () => {
  test("당첨 번호의 개수가 6개가 아니면 예외가 발생한다", () => {
    expect(() => {
      new Draw([1, 2, 3, 4, 5], 7);
    }).toThrow(ERRORS.WINNING_NUMBER_COUNT);

    expect(() => {
      new Draw([1, 2, 3, 4, 5, 6, 7], 8);
    }).toThrow(ERRORS.WINNING_NUMBER_COUNT);
  });

  test("당첨 번호에 중복된 숫자가 있으면 예외가 발생한다", () => {
    expect(() => {
      new Draw([1, 2, 3, 4, 5, 5], 6);
    }).toThrow(ERRORS.WINNING_NUMBER_DUPLICATE);
  });

  test("당첨 번호가 범위를 벗어나면 예외가 발생한다", () => {
    expect(() => {
      new Draw([0, 1, 2, 3, 4, 5], 6);
    }).toThrow(ERRORS.WINNING_NUMBER_RANGE);

    expect(() => {
      new Draw([1, 2, 3, 4, 5, 46], 7);
    }).toThrow(ERRORS.WINNING_NUMBER_RANGE);
  });

  test("보너스 번호가 범위를 벗어나면 예외가 발생한다", () => {
    expect(() => {
      new Draw([1, 2, 3, 4, 5, 6], 0);
    }).toThrow(ERRORS.BONUS_NUMBER_RANGE);

    expect(() => {
      new Draw([1, 2, 3, 4, 5, 6], 46);
    }).toThrow(ERRORS.BONUS_NUMBER_RANGE);
  });

  test("보너스 번호가 당첨 번호와 중복되면 예외가 발생한다", () => {
    expect(() => {
      new Draw([1, 2, 3, 4, 5, 6], 6);
    }).toThrow(ERRORS.BONUS_NUMBER_DUPLICATE);
  });
});
