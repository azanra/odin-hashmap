import HashMap from "./hashmap.js";

const test = new HashMap();
test.set("Manon", "anon");
console.log(test.bucket);

test.set("Manon", "new");
test.get("Manon");
test.has("Manon");
test.remove("test");
