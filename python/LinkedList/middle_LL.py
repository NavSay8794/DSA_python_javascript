# Given the head of a singly linked list, return the middle node of the linked list.

# If there are two middle nodes, return the second middle node.

# Approach
# This problem is solved using two pointers one of which acts as a slow pointer and other as a fast
# slow pointer will move one node at a time and fast will move 2 nodes
# this was if by the time the fast pointer reaches the end of the list the slow pointer reaches the middle


def middle_node(head):
    slow = head
    fast = head

    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next

    return slow
