function createLinkedList(values) {
    if (!values || values.length === 0) return null;
    
    let head = new Node(values[0]);
    let current = head;
    
    for (let i = 1; i < values.length; i++) {
        current.next = new Node(values[i]);
        current = current.next;
    }
    
    return head;
}