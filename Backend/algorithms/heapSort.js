function heapSort(arr) {
    const steps = [];
    const n = arr.length;
    const copy = [...arr];
    
    steps.push([...copy]);
    
    function heapify(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        
        if (left < n && arr[left] > arr[largest]) largest = left;
        if (right < n && arr[right] > arr[largest]) largest = right;
        
        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            steps.push([...arr]);
            heapify(arr, n, largest);
        }
    }
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(copy, n, i);
    }
    
    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
        [copy[0], copy[i]] = [copy[i], copy[0]];
        steps.push([...copy]);
        heapify(copy, i, 0);
    }
    
    return steps;
}

module.exports = heapSort;
