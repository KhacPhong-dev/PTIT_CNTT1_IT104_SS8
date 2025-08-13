function reverseArray<T>(arr: T[]): T[] {
    let reversedArr: T[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversedArr.push(arr[i]);
    }
    return reversedArr;
}
const numberArray = [1, 2, 3, 4, 5];
const stringArray = ["a", "b", "c", "d", "e"];
console.log(reverseArray(numberArray)); 
console.log(reverseArray(stringArray)); 