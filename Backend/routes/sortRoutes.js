const express = require("express");
const router = express.Router();

const bubbleSort = require("../algorithms/bubbleSort");
const selectionSort = require("../algorithms/selectionSort");
const insertionSort = require("../algorithms/insertionSort");
const mergeSort = require("../algorithms/mergeSort");
const quickSort = require("../algorithms/quickSort");
const heapSort = require("../algorithms/heapSort");

router.post("/", (req, res) => {
    const { array, algorithm } = req.body;

    console.log("Received request:", { array, algorithm });

    if (!Array.isArray(array)) return res.status(400).json({ error: "Array is required" });

    let steps;
    switch (algorithm) {
        case "bubble": steps = bubbleSort(array); break;
        case "selection": steps = selectionSort(array); break;
        case "insertion": steps = insertionSort(array); break;
        case "merge": steps = mergeSort(array); break;
        case "quick": steps = quickSort(array); break;
        case "heap": steps = heapSort(array); break;
        default: return res.status(400).json({ error: "Invalid algorithm" });
    }

    console.log("Steps returned:", steps.length);
    res.json({ steps });
});

module.exports = router;
