const filterButtons = document.querySelectorAll(".filters button");
const monthSections = document.querySelectorAll("section[data-month]");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedMonth = button.dataset.month;
        const isAll = selectedMonth === "all";
        localStorage.setItem("lastMonth", selectedMonth);


        monthSections.forEach((section) => {
            const sectionMonth = section.dataset.month;

            if (isAll || sectionMonth === selectedMonth) {
                section.classList.remove("hidden");
            } else {
                section.classList.add("hidden") ;
            } 
        });
        
        filterButtons.forEach((btn) => {
            btn.setAttribute("aria-pressed", "false");
        });

        button.setAttribute("aria-pressed", "true");

    });
});

