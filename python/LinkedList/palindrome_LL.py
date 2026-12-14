# Given the head of a singly linked list, return true if it is a palindrome or false otherwise.

#Approach 1: convert the list into and array, check whethr the array is palindrome usig 2 pointers
            # time complexity: O(n) , space complexxity: O(n)-> as an array is used

# Approach 2 : 
    #1. find the middle of the LL as to check for palindrome we have to chek is the left half
    #.  is equal to the right half
    #2. reverse second half of the LL. this way we will have a list which can be started from left
    #.  and another starting from the right
    #3. Compare the two lists. if there is not any element equal return false . else return true


def is_palindrome(head):
    # corner case
    # if head is empty
    if head == None:
        return False
    # if list has only one element
    if head.next == None:
        return True

    # find middle of ll
    slow = head
    fast = head

    while fast != None and fast.next != None:
        slow = slow.next
        fast = fast.next.next


    # reverse teh 2nd half using slow
    prev = None
    curr = slow

    while curr is not None:
        temp = curr.next
        curr.next = prev
        prev = curr
        curr = temp


    # compare the twp lists
    start = head
    end = prev
    while end != None:
        if start.val != end.val:
            return False
        start = start.next
        end = end.next
    return True