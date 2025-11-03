class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = [...numbers].sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }

    // 중복된 숫자 검증
    const uniqueNumbers = [...new Set(numbers)]
    if(uniqueNumbers.length!==6){
      throw new Error('[ERROR] 당첨 번호에 중복된 숫자가 있습니다. ')
    }

    // 숫자 범위 검증
    for(let num of numbers){
      if(num < 1 || num > 45){
        throw new Error('[ERROR] 로또 번호의 숫자 범위는 1~45까지입니다.')
      }
    }

    // 숫자 타입 검사
    for (let num of numbers) {
      if (!Number.isInteger(num)) {
        throw new Error("[ERROR] 로또 번호는 정수여야 합니다.");
      }
    }
  }

  getNumbers() {
    return [...this.#numbers];
  }

  // 다른 로또와 일치하는 개수 확인
  countMatches(otherNumbers) {
    return this.#numbers.filter(num => otherNumbers.includes(num)).length;
  }

  // 특정 번호 포함 여부
  contains(number) {
    return this.#numbers.includes(number);
  }

  // 문자열로 변환 (출력용)
  toString() {
    return `[${this.#numbers.join(', ')}]`;
  }
}

export default Lotto;
