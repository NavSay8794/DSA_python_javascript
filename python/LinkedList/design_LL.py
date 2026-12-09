class Node(object):
    def __init__(self, val):
        self.val = val
        self.next = None


class MyLinkedList(object):
    def __init__(self):
        self.head = None
        self.size = 0

    def get(self, index):
        # corner case: if index is out of bounds
        if index< 0 or index >= self.size:
            return -1

        curr = self.head
        for i in range(index):
            curr = curr.next
        return curr.val


    def addAtHead(self, val):
        newNode = Node(val)
        newNode.next = self.head
        self.head = newNode
        self.size +=1


    def addAtTail(self, val):
        # create a new Node
        newNode = Node(val)

        # corner case: if the list is empty
        if self.head is None:
            self.head = newNode
            
        else:
            # for adding at the tail we have to traverse to the end of linked list
            curr = self.head
            while curr.next is not None:
                curr = curr.next

            curr.next = newNode
        self.size += 1

    def addAtIndex(self, index, val):
        # corner case:
        # casse 1: if index is out of bounds
        if index < 0 or index > self.size:
            return;

        # case 2: if index is 0 the call addAtHead
        if index == 0:
            self.addAtHead(val)
            return

        # if index is the size fo the list then call addAtTail
        if index == self.size:
            self.addAtTail(val)
            return 
        
        # create a new node
        newNode = Node(val)

        # traverse to index-1 position
        curr = self.head
        for i in range(0,index-1):
            curr = curr.next

        #  add the curr.next to new nodes next and then change the curr.next to new ndoe
        newNode.next = curr.next
        curr.next = newNode
        self.size += 1

    def deleteAtIndex(self, index):
        # conrner case
        # index out of bounds

        if index < 0 or index >= self.size:
            return 
        if index == 0:
            self.head = self.head.next
            self.size -= 1
            return
        else:
            curr = self.head

            for i in range(index-1):
                curr = curr.next
            curr.next = curr.next.next
            self.size -= 1
            return;
