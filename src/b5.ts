function findFirstEven<T>(arr: T[]): T | undefined {
    for (const item of arr) {
        if (typeof item === "number" && item % 2 === 0) {
            return item;
        }
    }
    return undefined;
}
const mixedArray = [1, 3, 4, 5, 6];
const firstEven = findFirstEven(mixedArray);
console.log(firstEven); 