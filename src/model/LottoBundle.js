class LottoBundle {
  #lottoBundle;

  constructor(lottoBundle) {
    this.#lottoBundle = lottoBundle;
  }

  size() {
    return this.#lottoBundle.length;
  }

  getAll() {
    return [...this.#lottoBundle];
  }

  forEach(callback) {
    this.#lottoBundle.forEach(callback);
  }
}

export default LottoBundle;
