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

  static parseNumbers(input) {
    const trimmedInput = this.sanitize(input);

    if (trimmedInput === '') {
      return [];
    }

    return trimmedInput.split(',').map((item) => Number(item.trim()));
  }
}

export default InputParser;
