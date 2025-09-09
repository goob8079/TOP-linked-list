class LinkedList {
    constructor() {
        // add a head (first) node variable so its easier
        this.head = null;
    }

    append(value) {
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let current = this.head;
        // check if there is a next node,
        // if so, make it the current node
        while (current.nextNode) {
            current = current.nextNode;
        }
        // else, make the next node the newly appended node
        current.nextNode = newNode;
    }

    prepend(value) { 
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
            return;
        }    

        newNode.nextNode = this.head;
        this.head = newNode;
    }

    size() {
        let total = 0;

        if (this.head === null) {
            return total;
        }

        let current = this.head;
        while (current) {
            total++;
            current = current.nextNode;
        }

        return total;
    }

    head() {
        return this.head.data;
    }

    tail() {
        let current = this.head;
        while (current.nextNode) {
            current = current.nextNode;
        }

        return current.data;
    }

    at(index) {
        let current = this.head;
        let currentIndex = 0;

        while (current) {
            if (currentIndex == index) {
                return current.data;
            }
            currentIndex++;
            current = current.nextNode;
        }

        return "Index too low or high!";
    }

    pop() {
        let current = this.head
        // check the second to last node
        while (current.nextNode.nextNode) {
            current = current.nextNode;
        }
        // when at last node, remove (pop) it
        current.nextNode = null;
    }

    contains(value) {
        let current = this.head;

        while (current) {
            if (current.data === value) return true;
            current = current.nextNode;
        }
        return false;
    }

    find(value) {
        let current = this.head;
        let index = 0;

        while (current) {
            if (current.data === value) return index;
            index++;
            current = current.nextNode;
        }
        return null;
    }

    toString() {
        let string = "";
        let current = this.head;

        while (current) {
            string += ` (${current.data}) -> `;
            current = current.nextNode;
        }

        return string + "null";
    }

    insertAt(value, index) {
        const newNode = new Node(value);

        if (index === 0 || this.head === null) {
            newNode.nextNode = this.head;
            this.head = newNode;
            return;
        }

        let current = this.head;
        let prev = null;
        let currentIndex = 0;

        while (current && currentIndex < index) {
            prev = current;
            current = current.nextNode;
            currentIndex++;
        }

        prev.nextNode = newNode;
        newNode.nextNode = current;
    }

    removeAt(index) {
        if (this.head === null) return;

        if (index === 0) {
            this.head = this.head.nextNode;
            return;
        }

        let current = this.head;
        let prev = null;
        let currentIndex = 0;

        while (current && currentIndex < index) {
            prev = current;
            current = current.nextNode;
            currentIndex++;
        }

        if (current === null) return;

        prev.nextNode = current.nextNode;
    }
}

class Node {
    constructor(data) {
        this.data = data;
        this.nextNode = null;
    }
}

export { LinkedList };