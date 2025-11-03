import { Console } from "@woowacourse/mission-utils";
class InputHandler {
  /**
   * 구매 금액 입력 함수
   * @returns {number}
   */
  insertPurchaseAmount() {
    Console.print("구입금액을 입력해 주세요.");
    const PURCHASE_AMOUNT = Console.readLine();
    this.#validatePurchaseAmount(PURCHASE_AMOUNT);
    return PURCHASE_AMOUNT;
  }

  /**
   * 로또 당첨 번호 입력 함수
   * @returns {number[]}
   */
  insertLottoNumbers() {
    Console.print("로또 번호를 입력해 주세요.");
    const INPUT = Console.readLine();
    this.#validateLottoNumbers(INPUT);
    const LOTTO_NUMBERS = INPUT.split(",").map(Number);
    return LOTTO_NUMBERS;
  }
  /**
   * 보너스 번호 입력 함수
   * @returns {number}
   */
  insertBonusNumber() {
    Console.print("보너스 번호를 입력해 주세요.");
    const INPUT = Console.readLine();
    const BONUS_NUMBER = Number(INPUT);
    return BONUS_NUMBER;
  }
  /**
   * 구매 금액 유효성 검사 함수
   * @param {string} input
   * @throws {Error}
   */
  #validatePurchaseAmount(input) {
    const TRIMMED = String(input).trim();
    if (!/^\d+$/.test(TRIMMED)) {
      throw new Error("[ERROR] 구입금액은 숫자여야 합니다.");
    }
    if (!Number.isInteger(Number(TRIMMED)) || TRIMMED <= 0) {
      throw new Error("[ERROR] 구입금액은 양의 정수여야 합니다.");
    }
    if (TRIMMED % 1000 !== 0) {
      throw new Error("[ERROR] 구입금액은 1,000원 단위여야 합니다.");
    }
  }
  /**
   * 로또 번호 유효성 검사 함수
   * @param {string} input
   * @throws {Error}
   */
  #validateLottoNumbers(input) {
    if (!/^(\d{1,2},){5}\d{1,2}$/.test(input)) {
      throw new Error(
        "[ERROR] 로또 번호는 6개의 숫자여야 하며, 쉼표로 구분되어야 합니다."
      );
    }
    const LOTTO_NUMBERS = input.split(",").map(Number);
    if (LOTTO_NUMBERS.some((num) => num < 1 || num > 45)) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
    if (new Set(LOTTO_NUMBERS).size !== LOTTO_NUMBERS.length) {
      throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
    }
  }
}
export default InputHandler;
