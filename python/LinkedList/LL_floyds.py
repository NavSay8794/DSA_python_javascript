# Given head, the head of a linked list, determine if the linked list has a cycle in it.

# There is a cycle in a linked list if there is some node in the list that can be reached 
# again by continuously following the next pointer. Internally, pos is used to denote the index 
# of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

# Return true if there is a cycle in the linked list. Otherwise, return false.

"""
Approach:

Floyd's algo : 2 pointers -> one at 1x speed and 2 at 2x speed move in a circle then they will meet
at one point
we use the slow and fast pointer 
slow goes one step and fast goes 2 steps
 if slow == fast return true
 elkse false
"""

def has_cycle_fl(head):
    if head is None:
        return False

    slow = head
    fast = head.next # becasue we are checkibg for slow = fast and dont wnat it at first node to be true

    while slow != fast:
        if fast is None or fast.next is None:
            return False
        slow = slow.next
        fast = fast.next.next
    return True
