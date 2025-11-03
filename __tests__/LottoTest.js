import { Lotto } from "../src/models/index.js";
import { ERRORS } from "../src/constants/index.js";

describe("Lotto 클래스 테스트", () => {
  describe("생성자 및 검증", () => {
    test("로또 번호의 개수가 6개가 아니면 예외가 발생한다", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5]);
      }).toThrow(ERRORS.WINNING_NUMBER_COUNT);

      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 6, 7]);
      }).toThrow(ERRORS.WINNING_NUMBER_COUNT);
    });

    test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다", () => {
      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 5]);
      }).toThrow(ERRORS.WINNING_NUMBER_DUPLICATE);
    });

    test("로또 번호가 범위를 벗어나면 예외가 발생한다", () => {
      expect(() => {
        new Lotto([0, 1, 2, 3, 4, 5]);
      }).toThrow(ERRORS.WINNING_NUMBER_RANGE);

      expect(() => {
        new Lotto([1, 2, 3, 4, 5, 46]);
      }).toThrow(ERRORS.WINNING_NUMBER_RANGE);
    });
  });
});
