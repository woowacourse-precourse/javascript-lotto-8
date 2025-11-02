class InputParser {
  static sanitize(input) {
    return input.trim();
  }

  static parseAmount(input) {
    const trimmedInput = this.sanitize(input);

    // Number('') => 0
    if (trimmedInput === '') {
      return NaN;
    }

    return Number(trimmedInput);
  }

  static parseNumbers(input) {}
}

export default InputParser;
