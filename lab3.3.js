function insertAtHead(head, value) {
    return new Node(value, head);
}

function insertAtTail(head, value) {
    let newNode = new Node(value);
    
    if (head === null) return newNode;
    
    let current = head;
    while (current.next !== null) {
        current = current.next;
    }
    
    current.next = newNode;
    return head;
}