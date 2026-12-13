const filterButtons = document.querySelectorAll(".filters button");
const monthSections = document.querySelectorAll("section[data-month]");

async function loadNotes() {
    const response = await fetch("notes.json");
    const notes = await response.json();

        notes.forEach((note) => {
        monthSections.forEach((section) => {
            if ( section.dataset.month === note.month) {
                section.append(createNoteCard(note));
            }
        });
    });
}

loadNotes();

function createNoteCard(note) {
    const card = document.createElement("article");

    const heading = document.createElement("h3");
    heading.textContent = note.title;
    card.append(heading);

    const time = document.createElement("time");
    time.setAttribute("datetime", note.date);
    time.textContent = note.dateText;
    card.append(time);

    const list = document.createElement("ul");
    note.points.forEach((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        list.append(item);
    });
    card.append(list);

    return card;
}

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

