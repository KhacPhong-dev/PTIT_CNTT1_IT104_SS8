"use strict";
function flatten(arr) {
    let flatArray = [];
    for (const subArray of arr) {
        flatArray.push(...subArray);
    }
    return flatArray;
}
const numberArray1 = [[1, 2], [3, 4], [5, 6]];
const stringArray1 = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(numberArray1));
console.log(flatten(stringArray1));
