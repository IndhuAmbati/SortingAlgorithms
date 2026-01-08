function mergeSort(arr) {
    const steps = [];
    const copy = [...arr];
    
    function mergeSortHelper(arr, left, right) {
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            mergeSortHelper(arr, left, mid);
            mergeSortHelper(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }
    
    function merge(arr, left, mid, right) {
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;
        
        while (i < leftArr.length && j < rightArr.length) {
            if (leftArr[i] <= rightArr[j]) {
                arr[k++] = leftArr[i++];
            } else {
                arr[k++] = rightArr[j++];
            }
            steps.push([...arr]);
        }
        
        while (i < leftArr.length) {
            arr[k++] = leftArr[i++];
            steps.push([...arr]);
        }
        
        while (j < rightArr.length) {
            arr[k++] = rightArr[j++];
            steps.push([...arr]);
        }
    }
    
    steps.push([...copy]);
    mergeSortHelper(copy, 0, copy.length - 1);
    
    return steps;
}

module.exports = mergeSort;
