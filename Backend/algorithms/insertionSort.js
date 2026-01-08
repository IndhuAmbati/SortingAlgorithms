function insertionSort(arr) {
    const steps = [];
    const n = arr.length;
    const copy = [...arr];
    
    steps.push([...copy]);
    
    for (let i = 1; i < n; i++) {
        let key = copy[i];
        let j = i - 1;
        while (j >= 0 && copy[j] > key) {
            copy[j + 1] = copy[j];
            j--;
        }
        copy[j + 1] = key;
        steps.push([...copy]);
    }
    
    return steps;
}

module.exports = insertionSort;
