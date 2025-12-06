import Node from "./node.js";

class LinkedList {
  #head;

  constructor() {
    this.#head = null;
  }

  set head(head) {
    this.#head = head;
  }

  get head() {
    return this.#head;
  }

  append(value) {
    let temp = this.head;
    if (temp === null) {
      const node = new Node();
      node.value = value;
      this.head = node;
      return;
    }

    while (temp !== null) {
      if (temp.nextNode === null) {
        const node = new Node();
        node.value = value;
        temp.nextNode = node;
        break;
      }
      temp = temp.nextNode;
    }
  }

  contains(value) {
    let isContain = false;
    let temp = this.head;

    if (temp === null) return isContain;

    while (temp !== null) {
      const isFind = Object.keys(temp.value).find((val) => val === value);
      if (isFind) {
        isContain = true;
        break;
      }
      temp = temp.nextNode;
    }

    return isContain;
  }

  updateNode(key, newValue) {
    let temp = this.head;
    if (temp === null) return;

    while (temp !== null) {
      const isFind = Object.keys(temp.value).find((val) => val === key);
      if (isFind) {
        temp.value = { [isFind]: newValue };
        break;
      }
      temp = temp.nextNode;
    }
  }

  get(key) {
    let temp = this.head;
    if (temp === null) return;

    while (temp !== null) {
      const isFind = Object.keys(temp.value).find((val) => val === key);
      if (isFind) {
        return temp.value[isFind];
      }
      temp = temp.nextNode;
    }
  }

  remove(key) {
    let previous = null;
    let temp = this.head;
    if (temp === null) return;

    if (Object.keys(temp.value).find((val) => val === key)) {
      this.head = null;
      return;
    }

    while (temp !== null) {
      if (Object.keys(temp.value).find((val) => val === key)) {
        previous.nextNode = temp.nextNode;
        break;
      }
      previous = temp;
      temp = temp.nextNode;
    }
  }

  size() {
    let totalLength = 0;
    let temp = this.head;
    if (temp === null) return totalLength;

    while (temp !== null) {
      totalLength++;
      temp = temp.nextNode;
    }

    return totalLength;
  }

  keys() {
    let keysArr = [];
    let temp = this.head;
    if (temp === null) return null;

    while (temp !== null) {
      const currentKeys = Object.keys(temp.value);
      keysArr = [...keysArr, ...currentKeys];
      temp = temp.nextNode;
    }

    return keysArr;
  }

  values() {
    let valueArr = [];
    let temp = this.head;

    if (temp === null) return null;

    while (temp !== null) {
      const currentValues = Object.values(temp.value);
      valueArr = [...valueArr, ...currentValues];
      temp = temp.nextNode;
    }

    return valueArr;
  }

  entries() {
    let keyValuePair = [];
    let temp = this.head;

    if (temp === null) return null;

    while (temp !== null) {
      const currentKeys = Object.keys(temp.value);
      const currentValues = Object.values(temp.value);
      keyValuePair = [...keyValuePair, [...currentKeys, ...currentValues]];
      temp = temp.nextNode;
    }

    return keyValuePair;
  }
}

export default LinkedList;
