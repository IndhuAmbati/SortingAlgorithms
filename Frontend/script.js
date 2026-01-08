let isAnimating = false;
let animationSpeed = 800; 

const nodeStates = {
    NORMAL: 'normal',
    COMPARING: 'comparing',
    SWAPPING: 'swapping',
    SORTED: 'sorted',
    PIVOT: 'pivot'
};

// 1️⃣ Render nodes as cards
function renderBars(arr, stepInfo = {}) {
    const barsDiv = document.getElementById("bars");
    barsDiv.innerHTML = "";
    
    arr.forEach((value, index) => {
        const node = document.createElement("div");
        node.classList.add("node");
        
        // Apply State Colors
        let state = nodeStates.NORMAL;
        if (stepInfo.sorted?.includes(index)) state = nodeStates.SORTED;
        else if (stepInfo.swapping?.includes(index)) state = nodeStates.SWAPPING;
        else if (stepInfo.comparing?.includes(index)) state = nodeStates.COMPARING;
        else if (stepInfo.pivot === index) state = nodeStates.PIVOT;
        
        node.classList.add(state);
        node.innerHTML = `<span class="node-label">${value}</span>`;
        barsDiv.appendChild(node);
    });

    // Update Text Description
    const statusEl = document.getElementById("status");
    if (statusEl && stepInfo.description) {
        statusEl.textContent = stepInfo.description;
        statusEl.style.display = "block";
    }
}

// 2️⃣ Animation Controller
async function animate(steps) {
    isAnimating = true;
    const sortBtn = document.getElementById("sortBtn");
    sortBtn.disabled = true;

    for (let i = 0; i < steps.length; i++) {
        const currentArr = steps[i];
        const prevArr = i > 0 ? steps[i-1] : null;
        
        // Determine what happened in this step for coloring
        let info = { description: `Step ${i + 1} of ${steps.length}` };
        if (prevArr) {
            const diff = currentArr.map((v, idx) => v !== prevArr[idx] ? idx : null).filter(v => v !== null);
            if (diff.length === 2) {
                info.swapping = diff;
                info.description = `Swapping ${currentArr[diff[1]]} and ${currentArr[diff[0]]}`;
            } else {
                info.comparing = [i % currentArr.length]; // Simple highlight
            }
        }

        renderBars(currentArr, info);
        await new Promise(resolve => setTimeout(resolve, animationSpeed));
    }

    // Final "Success" State
    renderBars(steps[steps.length - 1], { 
        description: "✓ Sorting Complete!", 
        sorted: steps[0].map((_, i) => i) 
    });
    
    isAnimating = false;
    sortBtn.disabled = false;
}

// 3️⃣ Start Function
async function startSort() {
    if (isAnimating) return;
    
    const input = document.getElementById("arrayInput").value;
    const algorithm = document.getElementById("algorithm").value;
    if (!input) return alert("Enter numbers!");

    const array = input.split(",").map(n => Number(n.trim()));
    renderBars(array, { description: "Initial Array" });

    try {
        const response = await fetch("http://localhost:5000/sort", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ array, algorithm })
        });
        const data = await response.json();
        animate(data.steps);
    } catch (err) {
        alert("Backend not connected! Run 'node server.js'");
    }
}

document.getElementById("sortBtn").addEventListener("click", startSort);