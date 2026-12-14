// Given head, the head of a linked list, determine if the linked list has a cycle in it.

// There is a cycle in a linked list if there is some node in the list that can be reached 
// again by continuously following the next pointer. Internally, pos is used to denote the index 
// of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

// Return true if there is a cycle in the linked list. Otherwise, return false.


//Approach
// since a cycle in linked list means that the ll is not ending . 
// so we create a poiinter curr to ttaverse and a set to keep track of seen nodes
// curr will go till we get null in which case we retuern false stating that there is no cycle
// we keep adding the curr node in the set
// if at any point the curr node is already present in the set then we return true for cycle present

// this approach uses O(n) space complexity as we use a new set

const hasCycle = (head) =>{
    let curr = head
    let seenNodes = new Set()

    while(curr){
        if(seenNodes.has(curr)) return true
        seenNodes.add(curr)
        curr = curr.next
    }
    return false
}