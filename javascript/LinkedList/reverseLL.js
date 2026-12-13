//Given the head of a singly linked list, reverse the list, and return the reversed list.

//Approach
// now for reversing the ll we need to sever the current link of every node and make every 
// node point to the prev node
// 2 pointers -> curr to track thge current node and prev which will make up the reversed ll
// when we traverse through the ll 
// step1: store the current nodes next in a temp so that we have memory where to move teh curr next
// step2: make the current node's next point to prev 
// step3: we need to move the prev ahead so make the prev node as currrent
// step 4: we need to move the current node to the original next stored in temp

const reverseLL = (head)=>{
    let curr = head, prev = null

    while(curr !== null){
        let temp = curr.next // step 1
        curr.next = prev // step 2
        prev = curr // step 3
        curr = temp // step 4
    }

    return prev
}