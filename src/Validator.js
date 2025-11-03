const Validator = {
    validateInvestment(input) {
        if (!input) {
            throw new Error('[ERROR] 구입 금액은 숫자만 입력 가능합니다.');
        }
        
        const investment = Number(input);

        if (!Number.isInteger(investment)) {
            throw new Error('[ERROR] 정수의 금액만 입력 가능합니다.');
        }

        if (investment < 0) {
            throw new Error('[ERROR] 구입 금액은 0원 이상만 입력 가능합니다.');
        }

        if (investment < 1000) {
            throw new Error('[ERROR] 로또는 1장 이상 구입하셔야 합니다.');
        }

        if (investment % 1000 !== 0) {
            throw new Error('[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.');
        }
    },
    
    validateMainNumbers(input) {
        if(!input) {
            throw new Error('[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.');
        }
        const regex = /^[0-9\,]+$/;
        if (!regex.test(input)) {
            throw new Error('[ERROR] 올바른 숫자 형식을 쉼표(,)로 구분하여 입력해야 합니다.');
        }
        const numbers = input.split(',')

        if (numbers.some(number => isNaN(number))) {
            throw new Error('[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.');
        }
        let mainNumbers = numbers.map(Number);

        if (mainNumbers.length !== 6) {
            throw new Error('[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.');
        }

        if (mainNumbers.some(number => number < 1 || number > 45)) {
            throw new Error('[ERROR] 로또 번호 범위 내의 번호가 제대로 입력되지 않았습니다.');
        }

        mainNumbers = new Set(mainNumbers);

        if (mainNumbers.size !== 6) {
            throw new Error('[ERROR] 당첨 번호는 중복될 수 없습니다.');
        }

        return mainNumbers;
    },
    
    validateBonusNumber(input, mainNumbers) {
        if(!input) {
            throw new Error('[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.');
        }
        const regex = /^[0-9]+$/;
        if (!regex.test(input)) {
            throw new Error('[ERROR] 올바른 숫자 형식을 입력해야 합니다.');
        }

        const bonusNumber = Number(input);

        if (bonusNumber < 1 || bonusNumber > 45) {
            throw new Error('[ERROR] 로또 번호 범위 내의 번호가 제대로 입력되지 않았습니다.');
        }

        if (mainNumbers.has(bonusNumber)) {
            throw new Error('[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.');
        }
    }
}

export default Validator;