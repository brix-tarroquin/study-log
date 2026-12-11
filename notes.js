const filterButtons = document.querySelectorAll(".filters button");
const monthSections = document.querySelectorAll("section[data-month]");

function applyFilter(selectedMonth) {
    const isAll = selectedMonth === "all";

    monthSections.forEach((section) => {
        const sectionMonth = section.dataset.month;

        if (isAll || sectionMonth === selectedMonth) {
            section.classList.remove("hidden");
        } else {
            section.classList.add("hidden");
        }
    });

    filterButtons.forEach((btn) => {
        if (btn.dataset.month === selectedMonth) {
            btn.setAttribute("aria-pressed", "true");
        } else {
            btn.setAttribute("aria-pressed", "false");
        }

    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedMonth = button.dataset.month;
        localStorage.setItem("lastMonth", selectedMonth);
        applyFilter(selectedMonth);

    });
});

const savedMonth = localStorage.getItem("lastMonth"); 

if (savedMonth !== null) {
    applyFilter(savedMonth);
}

