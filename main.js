import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

list.append(1);
list.append(2);
list.append(3);

console.log(list.toString());
//=> "( 1 ) -> ( 2 ) -> ( 3 ) -> null"

list.insertAt(1, 10, 11)
console.log(list.toString());

list.removeAt(1);
console.log(list.toString());