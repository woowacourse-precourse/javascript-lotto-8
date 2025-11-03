class InputParser {
  static sanitize(input) {
    return input.trim();
  }

  static parseNumber(input) {
    const trimmedInput = this.sanitize(input);

    // Number('') => 0
    if (trimmedInput === '') {
      return NaN;
    }

    return Number(trimmedInput);
  }

  static parseNumbers(input) {
    const trimmedInput = this.sanitize(input);

    return trimmedInput.split(',').map((item) => {
      if (item === '') {
        return NaN;
      }
      return Number(item.trim());
    });
  }
}

export default InputParser;
