import WinningNum from "../src/WinningNum.js";

describe("당첨 번호 클래스 테스트", () => {
  describe("당첨 번호 테스트", () => {
    test("당첨 번호가 6개가 아니면 에러 발생", () => {
      expect(() => {
        new WinningNum([1, 2, 3, 4, 5]);
      }).toThrow("[ERROR] 당첨 번호는 6개여야 합니다.");
    });

    test("당첨 번호에 숫자가 아닌 값이 포함되면 에러 발생", () => {
      expect(() => {
        new WinningNum(['a','b','c','d','e','f']);
      }).toThrow("[ERROR] 당첨 번호는 숫자여야 합니다.");
    });

    test("당첨 번호가 1~45 범위를 벗어나면 에러 발생", () => {
      expect(() => {
        new WinningNum([1, 2, 3, 4, 5, 46]);
      }).toThrow("[ERROR] 당첨 번호는 1~45 범위의 숫자여야 합니다.");
    });

    test("당첨 번호에 중복된 숫자가 있으면 에러 발생", () => {
      expect(() => {
        new WinningNum([1, 2, 3, 4, 5, 5]);
      }).toThrow("[ERROR] 당첨 번호에 중복된 숫자가 있으면 안 됩니다.");
    });

    test("유효한 당첨 번호면 에러를 발생시키지 않음.", () => {
      expect(() => {
        new WinningNum([1, 2, 3, 4, 5, 6]);
      }).not.toThrow();
    });
  });

  describe("보너스 번호 테스트", () => {
    let winningNum;
    beforeEach(() => {
      winningNum = new WinningNum([1, 2, 3, 4, 5, 6]);
    });

    test("보너스 번호가 숫자가 아니면 에러 발생", () => {
      expect(() => {
        winningNum.setBonusNum('a');
      }).toThrow("[ERROR] 보너스 번호는 숫자여야 합니다.");
    });

    test("보너스 번호가 1~45 범위를 벗어나면 에러 발생", () => {
      expect(() => {
        winningNum.setBonusNum(46);
      }).toThrow("[ERROR] 보너스 번호는 1~45 범위의 숫자여야 합니다.");

      expect(() => {
        winningNum.setBonusNum(0);
      }).toThrow("[ERROR] 보너스 번호는 1~45 범위의 숫자여야 합니다.");
    });

    test("보너스 번호가 당첨 번호와 중복되면 에러 발생", () => {
      expect(() => {
        winningNum.setBonusNum(6); 
      }).toThrow("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    });

    test("유효한 보너스 번호면 에러를 발생시키지 않음.", () => {
      expect(() => {
        winningNum.setBonusNum(7);
      }).not.toThrow();
    });
  });
});