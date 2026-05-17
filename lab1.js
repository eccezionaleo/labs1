function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; 
        }
    }
    return -1;
}

let myArr1 = [3, 8, 1, 7, 5 , 13, 4 ,1, 11 , 17];
console.log("Результат:", linearSearch(myArr1, 17));
