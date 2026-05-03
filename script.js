const accordions = document.querySelectorAll(".accordion-header");

accordions.forEach(btn => {
    btn.addEventListener("click", () => {
        const item = btn.parentElement;

        item.classList.toggle("active");
    });
});