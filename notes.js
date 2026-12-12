const filterButtons = document.querySelectorAll(".filters button");
const monthSections = document.querySelectorAll("section[data-month]");
const notes = [
    {
        title: "Highlight active filter button",
        date: "2026-12-09",
        dateText: "December 9, 2026",
        month: "dec-2026",
        points: [
            "aria-pressed",
            "setAttribute",
            "Commenting code out, and breaking code on purpose to understand it"
        ]
    },
    {
        title: "frontend JavaScript",
        date: "2026-12-07",
        dateText: "December 7, 2026",
        month: "dec-2026",
        points: [
            "querySelector vs querySelectorAll",
            "reading a TypeError",
            "code that runs on load vs on click"
        ]
    },
    {
        title: "Semantic HTML & code reviews",
        date: "2026-12-05",
        dateText: "December 5, 2026",
        month: "dec-2026",
        points: [
            "Asked Claude for an explanation.",
            "Wrote 3 pages of valid, semantic HTML.",
            "Learned <article>, <section>, <dl>, <time>, anchor links, and aria-current.",
            "Used Git with the full stage, commit, push workflow.",
            "Read a code review and applied it."
        ]
    },
    {
        title: "Watched Fundamentals of Claude AI",
        date: "2026-11-30",
        dateText: "November 30, 2026",
        month: "nov-2026",
        points: [
            "Watched a video on the fundamentals of Claude AI, a large language model.",
            "Learned about the architecture and capabilities of Claude AI",
            "Gained a better understanding of how large language models work and their impact on AI development."
        ]
    }
];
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

notes.forEach((note) => {
    monthSections.forEach((section) => {
        if ( section.dataset.month === note.month) {
            section.append(createNoteCard(note));
        }
    });
});

const savedMonth = localStorage.getItem("lastMonth"); 

if (savedMonth !== null) {
    applyFilter(savedMonth);
}

