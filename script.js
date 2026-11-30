
const themeBtn = document.getElementById("themeBtn");

// Theme switch
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";
});

// Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        projects.forEach(project => {
            const match = category === "all" ||
                project.dataset.category === category;

            project.classList.toggle("hidden", !match);
        });
    });
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Animated statistics
const counters = document.querySelectorAll("[data-count]");

const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.count);
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 50));

            const timer = setInterval(() => {
                current = Math.min(current + increment, target);
                counter.textContent = current +
                    (target === 100 ? "%" : "+");

                if (current >= target) {
                    clearInterval(timer);
                }
            }, 30);

            countObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => countObserver.observe(counter));
