function flatten<T>(arr: T[][]): T[] {
    let flatArray: T[] = [];
    for (const subArray of arr) {
        flatArray.push(...subArray);
    }
    return flatArray;
}
const numberArray1 = [[1, 2], [3, 4], [5, 6]];
const stringArray1 = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(numberArray1)); 
console.log(flatten(stringArray1)); 