function execute(program) {
    let queue = [];
    for (let command of program) {
        if (command.startsWith("push")) {
            let val = parseInt(command.split(" ")[1], 10);
            queue.push(val);
        } else if (command === "pop") {
            if (queue.length === 0) {
                console.log("Queue is empty!");
            } else {
                queue.shift();
            }
        } else if (command === "peek") {
            if (queue.length === 0) {
                console.log("Queue is empty!");
            } else {
                console.log(queue[0]);
            }
        }
    }
    return queue;
}