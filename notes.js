const filterButtons = document.querySelectorAll(".filters button");
const monthSections = document.querySelectorAll("section[data-month]");

console.log(filterButtons);
console.log(monthSections);

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedMonth = button.dataset.month;
        console.log(selectedMonth);

        const isAll = selectedMonth === "all";
        monthSections.forEach((section) => {
            const sectionMonth = section.dataset.month;
            section.classList.remove("hidden");
            if (!isAll && sectionMonth !== selectedMonth) {
                section.classList.add("hidden");
            }
        });
    });
});
