
 class ListNode {
     val: number
     next: ListNode | null
     constructor(val?: number, next?: ListNode | null) {
         this.val = (val===undefined ? 0 : val)
         this.next = (next===undefined ? null : next)
    }
}

function reverseList(head: ListNode | null): ListNode | null {
    let pointer = head
    let prev = null
    
    while(pointer !== null){
       let next = pointer.next
       pointer.next = prev
       prev = pointer
       pointer = next
    }

    return prev
};

function reverseListRecursion(head: ListNode | null): ListNode | null {
    if(head === null) return null

    if(head.next === null){
        return head
    }

    const result = reverseListRecursion(head.next)
    
    if(result === null) return null
    if(head.next === null) return null

    head.next.next = head
    head.next = null    
  
    return result
};

const head = new ListNode(
    1,
    new ListNode(
        2,
        new ListNode(
            3
        )
    )
)

const result = reverseListRecursion(head)

