import HashMap from "./hashmap.js";
import hashSet from "./hashset.js";

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log(`Current node in the bucket is ${test.getFilledBucketAmount()}`);
console.log(`If current bucket need to grow: ${test.isTimeToGrow()}`);
console.log(`The length of the bucket is ${test.capacity}`);
console.log(`The bucket load level is ${test.loadLevel} \n`);

test.set("apple", "blue");
test.set("lion", "purple");

console.log("------After Updating Value-------- \n");

console.log(`Current node in the bucket is ${test.getFilledBucketAmount()}`);
console.log(`If current bucket need to grow: ${test.isTimeToGrow()}`);
console.log(`The length of the bucket is ${test.capacity}`);
console.log(`The bucket load level is ${test.loadLevel} \n`);

test.set("moon", "silver");

console.log("---------After Adding New Value------- \n");

console.log(`Current node in the bucket is ${test.getFilledBucketAmount()}`);
console.log(`If current bucket need to grow: ${test.isTimeToGrow()}`);
console.log(`The length of the bucket is ${test.capacity}`);
console.log(`The bucket load level is ${test.loadLevel} \n`);

test.set("moon", "gold");
test.set("lion", "gold");

console.log("------After Updating Value after expanding-------- \n");

console.log(`Current node in the bucket is ${test.getFilledBucketAmount()}`);
console.log(`If current bucket need to grow: ${test.isTimeToGrow()}`);
console.log(`The length of the bucket is ${test.capacity}`);
console.log(`The bucket load level is ${test.loadLevel} \n`);

test.get("lion");
test.has("apple");
test.remove("kite");
test.length();
test.keys();
test.values();
test.entries();
test.clear();

console.log("===============HashSet============\n");

const testSet = new hashSet();

testSet.set("First");
testSet.set("Second");
testSet.set("First");
testSet.set("frog");

testSet.has("frog");
testSet.has("Node");

testSet.remove("frog");
testSet.remove("removed");

testSet.length();
testSet.keys();

testSet.clear();

console.log("===============HashSet Testing============\n");

testSet.set("apple");
testSet.set("banana");
testSet.set("carrot");
testSet.set("dog");
testSet.set("elephant");
testSet.set("frog");
testSet.set("grape");
testSet.set("hat");
testSet.set("ice cream");
testSet.set("jacket");
testSet.set("kite");
testSet.set("lion");

console.log(`Bucket load level ${testSet.loadLevel} \n`);
console.log(`Bucket current size ${testSet.capacity} \n`);
testSet.length();
console.log(`Is it time to grow?, ${testSet.isItTimeToGrow()} \n`);

console.log("=======After overwriting nodes========= \n");

testSet.set("dog");
testSet.set("hat");

console.log(`Bucket load level ${testSet.loadLevel} \n`);
console.log(`Bucket current size ${testSet.capacity} \n`);
testSet.length();
console.log(`Is it time to grow?, ${testSet.isItTimeToGrow()} \n`);

console.log(`======After adding new nodes======== \n`);
testSet.set("moon");

console.log(`Bucket load level ${testSet.loadLevel} \n`);
console.log(`Bucket current size ${testSet.capacity} \n`);
testSet.length();
console.log(`Is it time to grow?, ${testSet.isItTimeToGrow()} \n`);

console.log(`======After growing and overwrite======== \n`);

testSet.set("ice cream");
testSet.set("jacket");

console.log(`Bucket load level ${testSet.loadLevel} \n`);
console.log(`Bucket current size ${testSet.capacity} \n`);
testSet.length();
console.log(`Is it time to grow?, ${testSet.isItTimeToGrow()} \n`);

testSet.has("moon");
testSet.has("elephant");
testSet.has("test");

testSet.length();
testSet.keys();

testSet.remove("frog");
testSet.remove("one");

testSet.length();
testSet.keys();

console.log(`======After growing and removing======== \n`);

console.log(`Bucket load level ${testSet.loadLevel} \n`);
console.log(`Bucket current size ${testSet.capacity} \n`);
testSet.length();
console.log(`Is it time to grow?, ${testSet.isItTimeToGrow()} \n`);
