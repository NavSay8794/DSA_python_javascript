// Given the head of a singly linked list, return true if it is a palindrome or false otherwise.

//Approach 1: convert the list into and array, check whethr the array is palindrome usig 2 pointers
            // time complexity: O(n) , space complexxity: O(n)-> as an array is used

// Approach 2 : 
    //1. find the middle of the LL as to check for palindrome we have to chek is the left half
    //.  is equal to the right half
    //2. reverse second half of the LL. this way we will have a list which can be started from left
    //.  and another starting from the right
    //3. Compare the two lists. if there is not any element equal return false . else return true


const isPalindrome = (head)=>{
    // corner cases 
    // head = null
    if(!head) return false
    // head has one node
    if(head?.next == null) return true

    //finding middle of ll
    let slow = head, fast = head

    while(fast && fast.next){
        slow = slow.next
        fast = fast.next.next
    }

    //reversing the 2nd half using slow as slow isin the middle
    let prev = null, curr = slow

    while(curr){
        let temp = curr.next
        curr.next = prev
        prev = curr
        curr = temp
    }

    // comparing the head and the prev lists
    let start = head, end = prev
    while(end!== null){
        if(start.val !== end.val) return false
        start = start.next
        end = end.next
    }
    return true
}