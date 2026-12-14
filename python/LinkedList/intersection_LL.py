# Given the heads of two singly linked-lists headA and headB,
#  return the node at which the two lists intersect.
#  If the two linked lists have no intersection at all, return null.

"""
Approach: now we have 2 lists and we need to check whether at any point in on list is the element 
of another.

step: make a set out of one list. this will have all the nodes of one list in the set
then travers through the 2nd list and check whether the node is present in the 2nd list 
"""


def intersection_LL(headA, headB):
    # step 1 create a set of list B
    setB = set()
    currB = headB
    while currB is not None:
        setB.add(currB)
        currB = currB.next

    # step2 : travers through the headA and check for nodes in set B
    while headA is not None:
        if headA in setB: 
            return headA
        headA = headA.next
    return None