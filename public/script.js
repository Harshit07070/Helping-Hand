function animateCounter(id, start, end, duration, suffix = "+") {
    const dom = document.getElementById(id);
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        dom.textContent = Math.floor(progress * (end - start) + start) + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Usage: animateCounter(id, start, end, duration in ms, optionalSuffix);
// You can adjust start, end, and duration as needed.
animateCounter("students-count", 200, 500, 2000);
animateCounter("st1", 300, 800, 2000);
animateCounter("st2", 1000, 1500, 2000);
animateCounter("st3", 50, 200, 2000);




