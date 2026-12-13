// Given the head of a singly linked list, return the middle node of the linked list.

// If there are two middle nodes, return the second middle node.

// Approach
// This problem is solved using two pointers one of which acts as a slow pointer and other as a fast
// slow pointer will move one node at a time and fast will move 2 nodes
// this was if by the time the fast pointer reaches the end of the list the slow pointer reaches the middle

import MyLinkedList from "./designLL.js";

const newLL = new MyLinkedList()

newLL.addAtHead(4)
newLL.addAtHead(3)
newLL.addAtHead(5)
newLL.addAtHead(1)
newLL.addAtTail(6)
// newLL.addAtIndex(3,2)
// newLL.deleteAtIndex(3)


console.log(newLL.get(3))


const middleLL = (head) =>{
    let slow = head, fast = head

    while(fast && fast.next){
        slow = slow.next
        fast = fast.next.next
    }

    return slow.val
}

console.log(middleLL(newLL))