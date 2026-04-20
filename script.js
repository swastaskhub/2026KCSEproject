// THEME TOGGLE
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// FAKE COMMENTS
const comments = [
    "Got 92% thanks to this project 🔥",
    "Very clean documentation, helped a lot!",
    "Database worked perfectly in Access 💯",
    "Easy to understand and submit",
    "Best KCSE project support ever 🙌",
    "Saved me a lot of time honestly",
];

const box = document.getElementById("commentBox");

let index = 0;

function showComment() {
    const div = document.createElement("div");
    div.className = "comment";
    div.textContent = comments[index];

    box.prepend(div);

    index = (index + 1) % comments.length;

    setTimeout(showComment, 2000);
}

showComment();