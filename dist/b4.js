"use strict";
// Viết hàm sử dụng generic type T và U để nhận hai đối tượng có kiểu khác nhau.
// Kết quả của hàm sẽ là một đối tượng mới chứa tất cả các thuộc tính của cả hai đối tượng đã được truyền vào, kết hợp với nhau.
function mergeObjects(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
const objA = { name: "Alice", age: 30 };
const objB = { city: "Hanoi", country: "Vietnam" };
const mergedObj = mergeObjects(objA, objB);
console.log(mergedObj);
