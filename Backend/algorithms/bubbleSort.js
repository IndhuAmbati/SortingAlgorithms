function bubbleSort(arr) {
    const steps = [];
    const n = arr.length;
    const copy = [...arr];
    
    steps.push([...copy]);
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (copy[j] > copy[j + 1]) {
                [copy[j], copy[j + 1]] = [copy[j + 1], copy[j]];
                steps.push([...copy]);
            }
        }
    }
    
    return steps;
}

module.exports = bubbleSort;
