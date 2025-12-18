import LinkedListSet from "./linkedListSet.js";

class hashSet {
  #loadFactor;
  #capacity;
  #bucket;

  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.bucket = new Array(this.capacity);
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

  get bucket() {
    return this.#bucket;
  }

  set bucket(bucket) {
    this.#bucket = bucket;
  }

  get loadLevel() {
    return this.capacity * this.loadFactor;
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  access(index) {
    if (index < 0 || index > this.bucket.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const currentBucket = this.bucket[index];
    return currentBucket;
  }

  store(list, index) {
    if (index < 0 || index > this.bucket.length) {
      throw new Error(`Trying to access index out of bucket`);
    }

    this.bucket[index] = list;
  }

  isItTimeToGrow() {
    const currentLength = this.length();
    return currentLength > this.loadLevel;
  }

  check() {
    if (this.isItTimeToGrow()) {
      const existingBucket = this.bucket;
      this.bucket = new Array(this.capacity * 2);
      this.capacity = this.bucket.length;

      existingBucket.forEach((item) => {
        if (item) {
          const currentKeys = item.keys();

          if (currentKeys.length > 0) {
            currentKeys.forEach((key) => {
              this.set(key);
            });
          }
        }
      });
    }
  }

  set(key) {
    const hashCode = this.hash(key);
    const currentBucket = this.access(hashCode);
    this.bucket;

    if (currentBucket) {
      const isContain = currentBucket.contains(key);
      if (isContain) return;

      currentBucket.append(key);
      this.check();
      return;
    }

    const linkedListSet = new LinkedListSet();
    linkedListSet.append(key);
    this.store(linkedListSet, hashCode);
    this.check();
  }

  has(key) {
    let isContain = false;
    const hashCode = this.hash(key);
    const accessedBucket = this.access(hashCode);

    if (accessedBucket) {
      const isListContain = accessedBucket.contains(key);

      if (isListContain) {
        isContain = isListContain;
        console.log(`${key} is exist in the bucket \n`);
        return isContain;
      }
    }

    console.log(`${key} don't exist in the bucket \n`);
    return isContain;
  }

  remove(key) {
    let isRemoved = false;
    const hashCode = this.hash(key);
    const accessedBucket = this.access(hashCode);

    if (accessedBucket) {
      const isContain = accessedBucket.contains(key);
      if (isContain) {
        accessedBucket.remove(key);
        isRemoved = true;
        console.log(`${key} is removed \n`);
        return;
      }
    }

    console.log(`${key} doesn't exist in the bucket \n`);
    return isRemoved;
  }

  length() {
    const storedKeys = this.bucket.reduce((total, item) => {
      if (item) {
        const totalNodes = item.size();
        return (total += totalNodes);
      }
    }, 0);

    console.log(`The amount of stored keys in the set is ${storedKeys} \n`);
    return storedKeys;
  }

  clear() {
    this.bucket = new Array(this.capacity);
    console.log("All entries in the bucket are removed \n");
  }

  keys() {
    let storedKeys = [];
    this.bucket.forEach((item) => {
      if (item) {
        const storedNode = item.keys();
        if (storedNode) {
          storedKeys = [...storedKeys, ...storedNode];
        }
      }
    });

    console.log(`All the keys inside the bucket are ${storedKeys} \n`);
    return storedKeys;
  }
}

export default hashSet;
