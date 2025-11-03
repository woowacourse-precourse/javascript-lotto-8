class WinningNumberValidator {
  static validate(input) {
    // 1. 입력값이 문자열인지 확인
    if (typeof input !== "string") {
      throw new Error("[ERROR] 당첨 번호는 문자열로 입력해야 합니다.");
    }

    // 2. 쉼표(,) 기준으로 분리
    const numbers = input.split(",").map((num) => Number(num.trim()));

    // 3. 숫자 변환 실패 체크
    if (numbers.some((num) => Number.isNaN(num))) {
      throw new Error("[ERROR] 당첨 번호는 숫자여야 합니다.");
    }

    // 4. 개수 검증
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    // 5. 중복 검증
    const unique = new Set(numbers);
    if (unique.size !== numbers.length) {
      throw new Error("[ERROR] 당첨 번호에 중복된 숫자가 있습니다.");
    }

    // 6. 범위 검증
    const isOutOfRange = numbers.some((num) => num < 1 || num > 45);
    if (isOutOfRange) {
      throw new Error("[ERROR] 당첨 번호는 1부터 45 사이의 숫자여야 합니다.");
    }

    return numbers;
  }
}

export default WinningNumberValidator;
