class App {
  async run() {
    const lottoInput = await Console.readLine('구입 금액을 입력해주세요 \n');
    if(!lottoInput) {
      throw new Error('[ERROR] 구입 금액을 입력하지 않았습니다.(1,000원 이상으로 입력해주세요.)')
    }
    if(lottoInput % 1000 !== 0){
      throw new Error('[ERROR] 1,000 단위로 입력해주세요.')
    }
  }
}

export default App;
