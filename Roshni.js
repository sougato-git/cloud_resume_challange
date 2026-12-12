// Visitor Counter
let count = localStorage.getItem("visitors");

count = count ? Number(count) + 1 : 1;

localStorage.setItem("visitors", count);

document.getElementById("visitor-count").innerText = count;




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


updateVisitorCounter("roshni");