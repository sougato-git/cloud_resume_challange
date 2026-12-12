// Simple visitor counter (stored in browser)

let visitors = localStorage.getItem("visitors");

if (visitors === null) {
    visitors = 1;
} else {
    visitors = Number(visitors) + 1;
}

localStorage.setItem("visitors", visitors);

document.getElementById("visitor-count").innerText = visitors;










async function updateVisitorCounter(pageKey) {
    const counterEl = document.getElementById("visitor-count");
    if (!counterEl) return;

    try {
        const response = await fetch(`http://127.0.0.1:5000/api/visit/${pageKey}`, {
            method: "POST"
        });
        if (!response.ok) throw new Error("Failed to fetch visitor count");

        const data = await response.json();
        counterEl.textContent = data.visitors;
    } catch (err) {
        console.error("Visitor counter error:", err);
        counterEl.textContent = "0";
    }
}

// Example for Amit.js (use "mukul", "roshni", "sneha", or "sougato" in their files):
updateVisitorCounter("amit");