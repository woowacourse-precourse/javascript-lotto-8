class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  /**
   * @param {Array} numbers
   */
  #validate(numbers) {
    const numSet = new Set();

    if (numbers.length !== 6) {
      throw new Error(
        '[ERROR] 로또 번호의 개수는 6개로 설정되어야 합니다.'
      );
    }

    for (let i = 0; i < numbers.length; i++) {
      const num = numbers[i];

      if (typeof num !== 'number' || Number.isNaN(num))
        throw new Error('[ERROR] 숫자와 쉼표(,)만으로 이루어진 문자열을 입력해주세요.');
    }

    numbers.forEach(num => {

      if (numSet.has(num))
        throw new Error('[ERROR] 로또에 중복된 번호가 존재합니다.');
      
      if (num < 1 || num > 45)
        throw new Error('[ERROR] 로또 구성 번호는 1~45 범위에 존재해야 합니다.');
      
      numSet.add(num);
    });
  }

  getNums() {
    return this.#numbers;
  }
}

export default Lotto;
