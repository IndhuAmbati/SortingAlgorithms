async function startSort() {
    const input = document.getElementById("arrayInput").value;
    const algorithm = document.getElementById("algorithm").value;

    if (!input) {
        alert("Enter array values!");
        return;
    }

    const array = input.split(",").map(Number);

    // Show initial bars
    renderBars(array);

    // Call backend
    const response = await fetch("http://localhost:5000/sort", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ array, algorithm })
    });

    const data = await response.json();
    animate(data.steps);
}

function renderBars(arr) {
    const barsDiv = document.getElementById("bars");
    barsDiv.innerHTML = "";

    arr.forEach(value => {
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value * 20 + "px";
        barsDiv.appendChild(bar);
    });
}

function animate(steps) {
    let i = 0;

    const interval = setInterval(() => {
        if (i >= steps.length) {
            clearInterval(interval);
            return;
        }
        renderBars(steps[i]);
        i++;
    }, 500);
}
