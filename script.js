// THEME TOGGLE
function toggleTheme() {
    document.body.classList.toggle("dark");
}

/* =========================
   FAKE COMMENTS SYSTEM
========================= */

const comments = [
    "Got 92% thanks to this project 🔥",
    "Very clean documentation, helped a lot!",
    "milestone one iko fiti 💯",
    "nilifanya yangu 2024",
    "Best KCSE project support ever",
    "Saved me a lot of time honestly",

    "Nilipata A plain bana, hii kitu ni legit kabisa",
    "This project is well structured and easy to understand",
    "Documentation ilikuwa clear sana, hakuna confusion",
    "Honestly worth every shilling I paid",
    "Nilikuwa na pressure but hii ilinisaidia sana",
    "Everything was organized vizuri sana",
    "Very professional work, I recommend 💯",
    "Hii project imenitoa mbali sana",
    "Clean UI na design iko top notch",

    "I scored 88% because of this, thanks alot!",
    "Nilimaliza project yangu mapema because of this",
    "Good explanation and flow, very helpful",
    "I liked how everything was already structured",
    "Hii ni life saver walai 😭",
    "Perfect for anyone struggling with KCSE project",

    "Nilikuwa sijui hata ERD ni nini but now naelewa vizuri",
    "The database ilikuwa working perfectly, no errors",
    "Simple, clean and straight to the point",
    "Support ilikuwa fast sana kwa WhatsApp",
    "Very reliable content, not fake like others",

    "Nilipata 90+ thanks to this system 🔥",
    "Hii ndio iliniokoa last minute",
    "Everything ilikuwa explained step by step",
    "Good value for money honestly",
    "Highly recommend to any KCSE student",

    "Nilipenda vile forms na reports zimepangwa",
    "The queries worked perfectly, no issues at all",
    "I didn't expect it to be this good",
    "Hii project iko professional kuliko nilivyotarajia",
    "Very detailed documentation",

    "Nilitumia hii nikapita vizuri sana",
    "Time saver sana especially kama uko late",
    "Everything ilikuwa ready, just small edits",
    "Support ilikuwa friendly sana",

    "Best investment for KCSE project",
    "Hii imenisaidia kupata confidence sana",
    "Very clean structure, easy to follow",
    "Nilifanya corrections kidogo tu nikafinish",

    "I would definitely recommend this to others",
    "Hii project ni legit, si scam",
    "Perfect for scoring high marks",
    "Nilimaliza bila stress mingi",

    "Very organized work, impressed kabisa",
    "Hii imenisaidia kuelewa database vizuri",
    "Worth it 100%",
    "Straight forward and effective",
];

/* =========================
   FAKE PURCHASE SYSTEM
========================= */

const names = [
    "Brian Otieno",
    "Aisha Mohamed",
    "Kevin Ouma",
    "Mercy Wanjiku",
    "John Mwangi",
    "Faith Akinyi",
    "David Kamau",
    "Sharon Atieno",
    "Peter Kipkorir",
    "Esther Njeri",
    "Samuel Odhiambo",
    "Grace Wairimu",
    "Ali Hassan",
    "Beatrice Nyambura",
    "Kelvin Mutua",
    "Nancy Achieng",
    "Joseph Kibet",
    "Diana Chebet",
    "Isaac Njuguna",
    "Caroline Adhiambo"
];

const products = [
    { name: "Milestone 1", price: "Ksh 500" },
    { name: "Milestone 2", price: "Ksh 800" },
    { name: "Full Project", price: "Ksh 1200" }
];

const box = document.getElementById("commentBox");

// create reusable comment box
const div = document.createElement("div");
div.className = "comment";
box.appendChild(div);

let index = 0;

/* =========================
   COMMENT ROTATION
========================= */

function showComment() {
    div.style.opacity = 0;

    setTimeout(() => {
        div.textContent = comments[index];
        div.style.opacity = 1;

        index = (index + 1) % comments.length;
    }, 300);
}

setInterval(showComment, 3000);
showComment();

/* =========================
   FAKE PURCHASE NOTIFICATIONS
   (Simulates every 30 min in real system)
   For demo: runs every 20 seconds
========================= */

function fakePurchase() {
    const name = names[Math.floor(Math.random() * names.length)];
    const product = products[Math.floor(Math.random() * products.length)];

    const purchase = document.createElement("div");
    purchase.className = "purchase";

    purchase.textContent = `${name} just purchased ${product.name} (${product.price})`;

    document.body.appendChild(purchase);

    setTimeout(() => {
        purchase.remove();
    }, 5000);
}

/* Demo interval (replace 20000 with 1800000 for real 30 min) */
setInterval(fakePurchase, 100000);

const toggleBtn = document.getElementById("themeToggle");

// load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// toggle theme
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // save preference
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    }
});