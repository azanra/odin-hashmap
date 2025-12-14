import LinkedList from "./linkedList.js";

class HashMap {
  #loadFactor;
  #capacity;
  #bucket;
  #hashCode;

  constructor() {
    this.#loadFactor = 0.75;
    this.#capacity = 16;
    this.#bucket = new Array(this.capacity);
  }

  get loadFactor() {
    return this.#loadFactor;
  }

  set capacity(capacity) {
    this.#capacity = capacity;
  }

  get capacity() {
    return this.#capacity;
  }

  set bucket(bucket) {
    this.#bucket = bucket;
  }

  get bucket() {
    return this.#bucket;
  }

  get loadLevel() {
    return this.capacity * this.loadFactor;
  }

  getFilledBucketAmount() {
    const filledBucketAmount = this.bucket.reduce((total, item) => {
      if (item) {
        return (total += item.size());
      }
    }, 0);

    return filledBucketAmount;
  }

  isTimeToGrow() {
    return this.getFilledBucketAmount() > this.loadLevel;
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
    const accessedBucket = this.bucket[index];

    return accessedBucket;
  }

  store(index, value) {
    if (index < 0 || index > this.bucket.length) {
      throw new Error("Trying to access index out of bounds");
    }
    this.bucket[index] = value;
  }

  check() {
    if (this.isTimeToGrow()) {
      const oldBucket = this.bucket;
      this.bucket = new Array(this.capacity * 2);
      this.capacity = this.bucket.length;

      oldBucket.forEach((item) => {
        if (item) {
          const nodeEntries = item.entries();

          if (nodeEntries.length > 0) {
            nodeEntries.forEach((entries) => {
              const [keys, values] = entries;
              this.set(keys, values);
            });
          }
        }
      });
    }
  }

  set(key, value) {
    const hashCode = this.hash(key);
    const accessedBucket = this.access(hashCode);

    if (accessedBucket) {
      const isContain = accessedBucket.contains(key);
      if (isContain) {
        accessedBucket.updateNode(key, value);
        return;
      }
      accessedBucket.append({ [key]: value });
      this.check();
      return;
    }

    const linkedList = new LinkedList();
    const nodeValue = { [key]: value };
    linkedList.append(nodeValue);

    this.store(hashCode, linkedList);
    this.check();
  }

  get(key) {
    const hashCode = this.hash(key);
    const accessedBucket = this.access(hashCode);

    if (accessedBucket && accessedBucket.contains(key)) {
      const value = accessedBucket.get(key);
      console.log(`${key} has the value of ${value}`);
      return value;
    }
    console.log("There is no linked list on the bucket address");
    return null;
  }

  has(key) {
    let isHave = false;
    const hashCode = this.hash(key);
    const accessedBucket = this.access(hashCode);

    if (accessedBucket) {
      isHave = accessedBucket.contains(key);
      console.log(`${key} exist in the list?: ${isHave}`);
      return isHave;
    }

    console.log(`${key} don't exist in the list`);
    return isHave;
  }

  remove(key) {
    let isRemoved = false;
    const hashCode = this.hash(key);
    const accessedBucket = this.access(hashCode);

    if (accessedBucket && accessedBucket.contains(key)) {
      accessedBucket.remove(key);
      isRemoved = true;
      console.log(`${key} is removed`);
      return isRemoved;
    }

    console.log("key doesn't exist in the list");
    return isRemoved;
  }

  length() {
    const keysAmount = this.bucket.reduce((total, item) => {
      if (item) {
        return (total += item.size());
      }
    }, 0);

    console.log(`Amount of the stored keys in bucket is: ${keysAmount}`);
    return keysAmount;
  }

  clear() {
    this.bucket = new Array(this.capacity);
    console.log(
      `Clear the bucket, ${this.bucket} with length of ${this.bucket.length}\n`
    );
  }

  keys() {
    let keysArr = [];
    this.bucket.forEach((item) => {
      if (item) {
        const currentItemKeys = item.keys();
        if (currentItemKeys) keysArr = [...keysArr, ...currentItemKeys];
      }
    });

    console.log(`All of the keys in the bucket ${keysArr}`);
    return keysArr;
  }

  values() {
    let valueArr = [];
    this.bucket.forEach((item) => {
      if (item) {
        const currentValues = item.values();
        if (currentValues) {
          valueArr = [...valueArr, ...currentValues];
        }
      }
    });

    console.log(`All the values in the bucket ${valueArr}`);
    return valueArr;
  }

  entries() {
    let keyValuePair = [];
    this.bucket.forEach((item) => {
      if (item) {
        const keyValues = item.entries();
        keyValuePair = [...keyValuePair, keyValues];
      }
    });

    console.log(`All the key value pair in the bucket ${keyValuePair}`);
    return keyValuePair;
  }
}

export default HashMap;
