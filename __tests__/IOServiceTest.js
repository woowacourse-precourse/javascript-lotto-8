jest.mock("@woowacourse/mission-utils");

import { Console } from "@woowacourse/mission-utils";
import IOService from "../src/IOService.js";

describe("IOService 클래스 테스트", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getPurchaseAmountInput 메서드 테스트", () => {
    test("'구입금액을 입력해 주세요.' 문구를 출력하고, 사용자의 입력을 반환한다.", async () => {
      Console.readLineAsync.mockResolvedValue("5000");

      await IOService.getPurchaseAmountInput();

      expect(Console.readLineAsync).toHaveBeenCalledWith(
        "구입금액을 입력해 주세요.\n",
      );
    });

    test("사용자가 입력한 금액을 반환한다.", async () => {
      Console.readLineAsync.mockResolvedValue("8000");

      const result = await IOService.getPurchaseAmountInput();

      expect(result).toBe("8000");
    });
  });

  describe("displayBoughtLottos 메서드 테스트", () => {
    test("구매한 로또 개수와 각 로또 번호를 출력한다.", () => {
      const mockLotto1 = {
        getNumbers: jest.fn().mockReturnValue([3, 11, 15, 29, 35, 44]),
      };
      const mockLotto2 = {
        getNumbers: jest.fn().mockReturnValue([7, 14, 18, 23, 37, 42]),
      };
      const boughtLottos = [mockLotto1, mockLotto2];

      IOService.displayBoughtLottos(boughtLottos);

      expect(Console.print).toHaveBeenNthCalledWith(1, "2개를 구매했습니다.");
      expect(Console.print).toHaveBeenNthCalledWith(
        2,
        "[3, 11, 15, 29, 35, 44]",
      );
      expect(Console.print).toHaveBeenNthCalledWith(
        3,
        "[7, 14, 18, 23, 37, 42]",
      );
    });
  });

  describe("getWinningNumbersInput 메서드 테스트", () => {
    test("'당첨 번호를 입력해 주세요.'를 출력하고, 사용자의 입력을 반환한다.", async () => {
      Console.readLineAsync.mockResolvedValue("5000");

      await IOService.getWinningNumbersInput();

      expect(Console.readLineAsync).toHaveBeenCalledWith(
        "당첨 번호를 입력해 주세요.\n",
      );
    });

    test("사용자가 입력한 당첨 번호를 반환한다.", async () => {
      Console.readLineAsync.mockResolvedValue("1,2,3,4,5,6");

      const result = await IOService.getWinningNumbersInput();

      expect(result).toBe("1,2,3,4,5,6");
    });
  });

  describe("getBonusNumberInput 메서드 테스트", () => {
    test("'보너스 번호를 입력해 주세요.'를 출력하고, 사용자의 입력을 반환한다.", async () => {
      Console.readLineAsync.mockResolvedValue("7");

      await IOService.getBonusNumberInput();

      expect(Console.readLineAsync).toHaveBeenCalledWith(
        "보너스 번호를 입력해 주세요.\n",
      );
    });

    test("사용자가 입력한 보너스 번호를 반환한다.", async () => {
      Console.readLineAsync.mockResolvedValue("8");

      const result = await IOService.getBonusNumberInput();

      expect(result).toBe("8");
    });
  });

  describe("displayWinningResult 메서드 테스트", () => {
    test("입력받은 통계와 수익률을 통해 당첨 통계와 각 등수별 당첨 개수, 수익률을 출력한다.", () => {
      const winningResult = {
        3: 5,
        4: 2,
        5: 1,
        "5+bonus": 0,
        6: 0,
      };

      const earningRate = 12.3;

      IOService.displayWinningResult(winningResult, earningRate);

      expect(Console.print).toHaveBeenNthCalledWith(1, "\n당첨 통계\n---");
      expect(Console.print).toHaveBeenNthCalledWith(
        2,
        "3개 일치 (5,000원) - 5개",
      );
      expect(Console.print).toHaveBeenNthCalledWith(
        3,
        "4개 일치 (50,000원) - 2개",
      );
      expect(Console.print).toHaveBeenNthCalledWith(
        4,
        "5개 일치 (1,500,000원) - 1개",
      );
      expect(Console.print).toHaveBeenNthCalledWith(
        5,
        "5개 일치, 보너스 볼 일치 (30,000,000원) - 0개",
      );
      expect(Console.print).toHaveBeenNthCalledWith(
        6,
        "6개 일치 (2,000,000,000원) - 0개",
      );
      expect(Console.print).toHaveBeenNthCalledWith(
        7,
        "총 수익률은 12.3%입니다.",
      );
    });
  });

  describe("displayErrorMessage 메서드 테스트", () => {
    test("입력받은 에러 메시지를 '[ERROR] ' 접두어와 함께 출력한다.", () => {
      const errorMessage = "유효하지 않은 입력입니다.";

      IOService.displayErrorMessage(errorMessage);

      expect(Console.print).toHaveBeenCalledWith(`[ERROR] ${errorMessage}`);
    });
  });
});
