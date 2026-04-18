
// Generic Function


function getLastItem<T>(arr: T[]): T | null {
    if (arr.length === 0) {
        return null;
    }
    const last = arr[arr.length - 1];
    return last ?? null;
};

console.log(getLastItem([1, 2, 3]));
console.log(getLastItem(["a", "b", "c"]));
console.log(getLastItem([]));