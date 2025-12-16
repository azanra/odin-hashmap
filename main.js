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

// testSet.remove("frog");
testSet.remove("removed");

testSet.length();
// testSet.clear();

testSet.keys();
