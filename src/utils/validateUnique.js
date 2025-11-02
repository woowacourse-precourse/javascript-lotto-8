export function validateUnique(inputs) {
  const winningNumbers = [...inputs].sort((a, b) => a - b);

  if (
    winningNumbers.some((number, index) => {
      return number === winningNumbers[index + 1];
    })
  ) {
    throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
    
  }
}
