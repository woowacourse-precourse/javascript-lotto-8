class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if(!Array.isArray(numbers)){
      throw new Error("[ERROR] 로또 번호는 배열 형태여야 합니다");
    }
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
    numbers.forEach((num) => {
      if (typeof num !== "number" || isNaN(num)) {
        throw new Error("[ERROR] 로또 번호는 숫자여야 합니다.");
      }
      if (num < 1 || num > 45) {
        throw new Error("[ERROR] 로또 번호는 1부터 45 사이여야 합니다.");
      }
    });

    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== 6) {
      throw new Error("[ERROR] 중복된 번호가 있습니다.");
    }
  }

  getNumbers() {
    return this.#numbers;
  }

}

export default Lotto;
