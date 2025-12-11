class hashSet {
  #loadFactor;
  #capacity;

  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
  }

  get loadFactor() {
    return this.#loadFactor;
  }

  set loadFactor(loadFactor) {
    this.#loadFactor = loadFactor;
  }

  get capacity() {
    return this.#capacity;
  }

  set capacity(capacity) {
    this.#capacity = capacity;
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charAt(key[i])) % this.capacity;
    }

    return hashCode;
  }
}
