import { LinkedList } from "./linkedList.js";

const linkedList = new LinkedList();

linkedList.append("Cat");
linkedList.append("Rat");
linkedList.append("Bat");
linkedList.append("Hat");
linkedList.append("Mat");

console.log(linkedList.toString());

linkedList.pop();
console.log(linkedList.toString());