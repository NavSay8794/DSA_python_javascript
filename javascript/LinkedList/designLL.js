// creating a node function
const Node = function (val) {
  this.val = val;
  this.next = null;
};

//creating a LINKED list
const MyLinkedList = function () {
  this.head = null;
  this.size= 0;
};

// adding a new node at the head
MyLinkedList.prototype.addAtHead = function (val) {
  let newNode = new Node(val);
  newNode.next = this.head;
  this.head = newNode;
  this.size++;
};

//Adding a node at tail
MyLinkedList.prototype.addAtTail = function (val) {
  let newNode = new Node(val);

  if (this.head == null) {
    this.head = newNode;
  } else {
    let curr = this.head;
    while (curr.next) {
      curr = curr.next;
    }
    curr.next = newNode;
  }
  this.size++;
};

MyLinkedList.prototype.addAtIndex = function (index, val) {
  if (index < 0 || index >= this.size) return;
  // create a new Node
  let newNode = new Node(val);

  //cornerCase 1 - if the index where we want to add is 0;
  if (index === 0) {
    this.addAtHead(val);
    return;
  }
  // if index is at theend of the list
  else if (index === this.size) {
    this.addAtTail(val);
    return;
  } else {
    // for adding at an index we need toi traverse to index-1
    let curr = this.head;
    for (let i = 0; i < index - 1; i++) {
      curr = curr.next;
    }

    newNode.next = curr.next;
    curr.next = newNode;
    this.size++;
  }
};

MyLinkedList.prototype.get = function (index) {
  if (index < 0 || index >= this.size) return -1;

  let curr = this.head;
  for(let i = 0; i< index; i++){
    curr = curr.next
  }

  return curr.val
};
MyLinkedList.prototype.deleteAtIndex = function (index) {
  if (index < 0 || index >= this.size) return;

  if (index == 0) {
    this.head = this.head.next;
  } else {
    let curr = this.head;
    for (let i = 0; i < index - 1; i++) {
      curr = curr.next;
    }

    curr.next = curr.next.next;
  }
  this.size--;
};


export default MyLinkedList