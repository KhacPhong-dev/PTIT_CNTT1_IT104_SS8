"use strict";
function findElement(arr, value) {
    for (const item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}
const numbers = [1, 2, 3, 4, 5];
const searchValue = 3;
const foundElement = findElement(numbers, searchValue);
console.log(foundElement);
