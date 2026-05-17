function appendAndCount(arr, values) {
    for (let i = 0; i < values.length; i++) {
        arr.push(values[i]);
    }
    return arr.length;
}
let myArr2 = [10, 20];
let newValues = [30, 40, 50];
console.log("Нова кількість елементів:", appendAndCount(myArr2, newValues)); 