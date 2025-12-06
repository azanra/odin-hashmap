import HashMap from "./hashmap.js";

const test = new HashMap();
test.set("Manon", "anon");
test.set("Test", "this");
test.set("owo", "kyu");
console.log(test.bucket);

test.set("Manon", "new");
test.get("Manon");
test.has("Manon");
test.length();

test.keys();
test.values();
test.entries();
