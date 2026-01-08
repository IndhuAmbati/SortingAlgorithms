const bubble = require('./algorithms/bubbleSort');
const selection = require('./algorithms/selectionSort');
const insertion = require('./algorithms/insertionSort');
const merge = require('./algorithms/mergeSort');
const quick = require('./algorithms/quickSort');
const heap = require('./algorithms/heapSort');

const test = [64, 34, 25, 12, 22, 11, 90];
console.log('Input:', test);
console.log('');

const algos = {
    'Bubble': bubble,
    'Selection': selection,
    'Insertion': insertion,
    'Merge': merge,
    'Quick': quick,
    'Heap': heap
};

for (const [name, func] of Object.entries(algos)) {
    const steps = func([...test]);
    const final = steps[steps.length - 1];
    const isSorted = JSON.stringify(final) === JSON.stringify([11, 12, 22, 25, 34, 64, 90]);
    console.log(`${name}: ${JSON.stringify(final)} - ${isSorted ? '✓' : '✗ WRONG'}`);
}
