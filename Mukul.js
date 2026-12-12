
document.addEventListener("DOMContentLoaded", () => {

    // 1. Website Visitor Counter
    const visitorCount = document.getElementById("visitor-count");

    // Replace this URL with your AWS API Gateway URL
    const API_URL = "YOUR_API_GATEWAY_URL";

    async function updateVisitorCount() {

        if (!visitorCount) return;

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Unable to fetch visitor count");
            }

            const data = await response.json();

            // Supports either response format
            const count = data.count ?? data.visitorCount;

            visitorCount.textContent =
                Number(count).toLocaleString("en-IN");

        } catch (error) {
            console.error("Visitor Counter Error:", error);
            visitorCount.textContent = "Unavailable";
        }
    }

    updateVisitorCount();


    // 2. Dynamic Footer Year
    const footer = document.querySelector("footer p:last-child");

    if (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} Mukul Hazra. All Rights Reserved.`;
    }


    // 3. Smooth Scroll Animation
    const sections = document.querySelectorAll("section");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        sections.forEach(section => {
            observer.observe(section);
        });

    } else {
        sections.forEach(section => {
            section.classList.add("visible");
        });
    }


    // 4. Console Welcome Message
    console.log("Welcome to Mukul Hazra's Cloud Resume Website!");

});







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


updateVisitorCounter("mukul");



document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault(); // Stops the browser from refreshing login.html on submit

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const messageEl = document.getElementById("message");

    // Option A: Using the /api/login Flask route from earlier
    try {
        const res = await fetch("http://127.0.0.1:5000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok && data.success) {
            sessionStorage.setItem("loggedIn", "true");
            window.location.replace("Mukul.html");
        } else {
            messageEl.textContent = data.message || "Invalid credentials";
        }
    } catch (err) {
        messageEl.textContent = "Could not reach login server";
    }
});