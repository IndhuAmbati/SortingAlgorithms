function selectionSort(arr) {
    const steps = [];
    const n = arr.length;
    const copy = [...arr];
    
    steps.push([...copy]);
    
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (copy[j] < copy[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
            [copy[i], copy[minIdx]] = [copy[minIdx], copy[i]];
            steps.push([...copy]);
        }
    }
    
    return steps;
}

module.exports = selectionSort;
