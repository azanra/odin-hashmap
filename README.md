# Odin HashMap

This is submission for [Odin HashMap](https://www.theodinproject.com/lessons/javascript-hashmap) project.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
- [My process](#my-process)
  - [What I learned](#what-i-learned)

## Overview

### The challenge

Users should be able to:

- Adding key and value pair into the bucket
- get the value from certain key
- check whether the bucket have certain key
- get the amount of stored keys in the bucket
- remove all entries in the bucket
- get all the keys in the bucket
- get all the values in the bucket
- get all key and value pair in the bucket

### What I learned

HashMap is an array, where each array contain a bucket to store the value. the difference with normal array is that it doesn't direct accessed the bucket with an index, instead it do so with the hash number it get from the key that it inputted. the key that is stored in the bucket is unique (there can only one instance on the bucket).

Hashing is when taking an input (in this case is the key) and outputting certain value. and those value will be used as an address to access the bucket (array).

```js
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }
```

it will modulo the hash code with capacity to spread the hash number evenly on the bucket, depending on the capacity of the bucket it currently have.

Because of that there are possibility that multiple key will be placed in the same bucket (collision), because the keys are different and to avoid collision, each bucket will contain linked list.

if the keys is already exist then it will update it value, if it doesn't exist it will append it to the list. if the bucket doesn't have linked list, it will create the list and append it.

```js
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
```

so the steps when setting will be

- takes the key and value pair
- get the hash code from the key, which will be used to access the bucket
- check if bucket already exist, if so check if the bucket already contain the value, if so update it value, else append the node.
- if not create the list and append the new node into the list and buckets.

to minimize collision, we need to grow the bucket if it exceed the load level,

```js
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
```

-get load level from multiply the load factor and capacity if it exceed it then.
-store the old bucket.
-create a new bucket with new capacity.
-multiply the current capacity twice.
-then we loop through the old bucket,

- get all the keys and value pair, and for each pair set it again into the new buckets

The difference with hashMap and hashSet is that

- HashMap store key and value pair, where each key stored need to be unique and only stored once
- HashSet store the keys, where each key is need to be unique and only stored once
