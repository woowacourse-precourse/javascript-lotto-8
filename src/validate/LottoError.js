export class LottoError extends Error {
  constructor(message) {
    const msg = String(message).startsWith("[ERROR]")
      ? message
      : `[ERROR] ${message}`;
    super(msg);
    this.name = "LottoError";
  }
}

export function lottoError(message) {
  return new LottoError(message);
}
