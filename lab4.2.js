function processTasksFifo(tasks) {
    let queue = [];
    let result = [];
    
    for (let task of tasks) {
        queue.push(task);
    }
    
    while (queue.length > 0) {
        result.push(queue.shift());
    }
    
    return result;
}