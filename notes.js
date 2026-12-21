const main = document.querySelector("main");
const filters = document.querySelector(".filters");

async function loadNotes() {
    try {
        const response = await fetch("notes.json");

        if (!response.ok) {
            throw new Error(`notes.json returned ${response.status}`);
        }

        const notes = await response.json();

        notes.forEach((note) => {
            let section = document.querySelector(`section[data-month="${note.month}"]`);

            if (section === null) {
                section = createMonth(note);
            }

            section.append(createNoteCard(note));
        });

        const savedMonth = localStorage.getItem("lastMonth");
        const savedButton = filters.querySelector(`button[data-month="${savedMonth}"]`);

        if (savedButton !== null) {
            applyFilter(savedMonth);
        }
    } catch (error) {
        console.error(error);
        showLoadError();
    }
}

loadNotes();

function showLoadError() {
    const message = document.createElement("p");
    message.setAttribute("role", "alert");
    message.textContent = "The notes couldn't load. Refresh the page to try again.";
    main.append(message);
}

function createMonth(note) {
    const monthName = new Date(note.date).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });

    const button = document.createElement("button");
    button.type = "button";
    button.dataset.month = note.month;
    button.setAttribute("aria-pressed", "false");
    button.textContent = monthName;
    filters.append(button);

    const section = document.createElement("section");
    section.dataset.month = note.month;

    const heading = document.createElement("h2");
    heading.textContent = monthName;
    section.append(heading);
    main.append(section);

    return section;
}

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

    document.querySelectorAll("section[data-month]").forEach((section) => {
        const isMatch = section.dataset.month === selectedMonth;
        section.classList.toggle("hidden", !isAll && !isMatch);
    });

    filters.querySelectorAll("button").forEach((button) => {
        const isSelected = button.dataset.month === selectedMonth;
        button.setAttribute("aria-pressed", isSelected);
    });
}

filters.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (button === null) {
        return;
    }

    localStorage.setItem("lastMonth", button.dataset.month);
    applyFilter(button.dataset.month);
});
