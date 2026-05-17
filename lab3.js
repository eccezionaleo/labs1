function insertAtPosition(arr, index, value) {
    arr.splice(index, 0, value);
    
    return arr;
}
let myArr3 = [10, 20, 30, 40];
console.log("Масив після вставки:", insertAtPosition(myArr3, 3, 99)); 