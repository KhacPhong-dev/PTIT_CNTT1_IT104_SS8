function partialUpdate<T, U>(obj: T, updates: Partial<U>): T & Partial<U> {
    return { ...obj, ...updates };
}
const originalObj = { name: 'Alice', age: 30, job: 'Developer' };
const updates1 = { age: 31 };
const updates2 = { name: 'Bob', job: 'Designer' };
const updatedObj1 = partialUpdate(originalObj, updates1);
const updatedObj2 = partialUpdate(originalObj, updates2);
console.log(updatedObj1); 
console.log(updatedObj2); 