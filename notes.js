const filterButtons = document.querySelectorAll(".filters button");
const monthSections = document.querySelectorAll("section[data-month]");

console.log(filterButtons);
console.log(monthSections);

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedMonth = button.dataset.month;
        const isAll = selectedMonth === "all";

        monthSections.forEach((section) => {
            const sectionMonth = section.dataset.month;

            if (isAll || sectionMonth === selectedMonth) {
                section.classList.remove("hidden");
            } else {
                section.classList.add("hidden");
            }
        });
    });
});

