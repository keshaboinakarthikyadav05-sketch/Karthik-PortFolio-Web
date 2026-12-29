/* Portfolio data and interactions for Keshaboina Karthik (KKY). */
const $ = (s) => document.querySelector(s);

const art = (a, b, label, id) =>
  `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#${id})"/><g fill="none" stroke="#fff" stroke-opacity=".22">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="256" cy="42" r="${22 + i * 24}"/>`).join("")}</g><text x="22" y="172" font-family="Anton,Impact,sans-serif" font-size="44" letter-spacing="1" fill="#fff">${label}</text></svg>`;

const projects = [
  {
    t: "Bill My Milk",
    c: "Web App",
    y: "Live Demo",
    art: art("#7a1f3d", "#151932", "MILK", "g1"),
    d: "A web application for managing milk billing and related customer transactions.",
    tech: ["Python", "Flask", "PostgreSQL", "React", "TypeScript"],
    url: "https://bill-my-milk-frontend.vercel.app/",
  },
  {
    t: "Mechanical Design Decision Support System",
    c: "Engineering",
    y: "Live Demo",
    art: art("#0f5c63", "#121a30", "DESIGN", "g2"),
    d: "Client-side web application with a step-by-step wizard for bolt joint design (Von Mises/Tresca failure theories, torque-tension, S-N fatigue curves, Goodman diagrams) and spring design (helical, leaf, concentric), with Chart.js visualisations and A4 PDF report export.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Chart.js", "jsPDF", "html2canvas"],
    url: "https://mech-design-decision-support-system.netlify.app/",
  },
  {
    t: "Karthik’s Cart — E-commerce Website",
    c: "E-Commerce",
    y: "Live Demo",
    art: art("#3b2a86", "#10162e", "CART", "g3"),
    d: "Deployed e-commerce web application with product browsing across fashion, mobiles, electronics, and laptops, designed to organise product information and support the shopping experience.",
    tech: ["React", "TypeScript", "Flask", "PostgreSQL", "Razorpay"],
    url: "https://e-commerce-website-karthik-s-cart.vercel.app/",
  },
  {
    t: "Inventory Control System",
    c: "Python",
    y: "Python OOP",
    art: art("#8a4b12", "#171422", "STOCK", "g4"),
    d: "Python inventory management application with user login and authentication, a central data layer for adding and tracking stock, automatic stock deduction on billing, and low-stock alerts across separate modules for authentication, inventory, billing, and database operations.",
    tech: ["Python", "Flask", "SQLite", "Tkinter", "OOP"],
    url: "https://github.com/keshaboinakarthikyadav05-sketch/Inventory_Control_System",
  },
];

const experienceItems = [
  ["Websites & AI-Enabled Products", "Built websites and AI-enabled products as part of the Centle team.", "TEAM"],
  ["Celebrity Glow", "Worked on Celebrity Glow alongside the Centle development team.", "PRODUCT"],
  ["E-Commerce RAG Q&A System", "Built a RAG-based question-and-answer system for an e-commerce website.", "GEN AI"],
  ["Document Retrieval Pipeline", "Developed parts of the retrieval pipeline for a RAG-based customer support assistant using chunking, embeddings, and a vector database.", "PIPELINE"],
  ["Documents, FAQs & Support Tickets", "Worked with company documents, FAQs, and resolved support tickets to retrieve relevant context for LLM-generated responses.", "RAG"],
  ["Chunking & Re-ranking", "Tuned chunk size and overlap and experimented with re-ranking to improve retrieval on vague, broad questions, collaborating with team members on retrieval relevance and response quality.", "TUNING"],
];

const achievements = [
  ["Runner-Up, Robotics Pitch — Tech-a-Thon 2025", "Presented the design to a judging panel"],
  ["Runner-Up, Project Expo — Acumen 2024", "Recognised for practical innovation and project modelling"],
  ["Python PCEP Certification", "Udemy"],
  ["Oracle SQL Certification", "Great Learning"],
];

const skillGroups = [
  ["AI & GenAI", ["NLP Fundamentals", "LLMs", "RAG", "Prompt Engineering", "Embeddings", "Vector Databases"]],
  ["Programming & Databases", ["Python", "SQL", "Object-Oriented Programming"]],
  ["Web Development", ["HTML", "CSS", "JavaScript", "Bootstrap", "Chart.js", "jsPDF", "html2canvas"]],
  ["Data Analytics & ML", ["Pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis", "Data Visualization", "ML Fundamentals", "Regression", "Classification", "Clustering"]],
  ["Tools", ["Git", "GitHub", "VS Code", "MS Office"]],
  ["Professional Skills", ["Problem Solving", "Logical Thinking", "Analytical Skills", "Communication", "Teamwork", "Adaptability"]],
];

const journey = [
  ["2026", "Centle Tri City AI-thon 2026", "Centle Team · KITS Warangal College", "Contributed as part of the Centle team in organizing the Centle Tri City AI-thon 2026 hosted at KITS Warangal College."],
  ["3 Months", "Gen AI Developer Intern", "Centle India", "Built websites and AI-enabled products as part of the Centle team, worked on Celebrity Glow, built a RAG-based Q&A system for an e-commerce website, and developed parts of a RAG document retrieval pipeline using chunking, embeddings, and a vector database."],
  ["2025", "Runner-Up, Robotics Pitch", "Tech-a-Thon 2025", "Presented the robotics design to a judging panel and earned Runner-Up recognition."],
  ["2024", "Runner-Up, Project Expo", "Acumen 2024", "Recognised for practical innovation and project modelling."],
  ["2022 – 2026", "B.E., Mechanical Engineering", "Vasavi College of Engineering", "Completed B.E. in Mechanical Engineering (CGPA: 7.97 / 10) while building software, data, and Generative AI projects."],
];

const mini = [
  ["Gen AI Developer Internship", "Centle India · 3 Months"],
  ["Centle Tri City AI-thon 2026", "Team contributor · KITS Warangal College"],
  ["B.E., Mechanical Engineering", "Vasavi College of Engineering · CGPA 7.97 / 10"],
  ["Python PCEP & Oracle SQL", "Udemy & Great Learning"],
];

$("#wins").innerHTML = experienceItems
  .map(([t, s, y], i) => `<li data-l><i>${String(i + 1).padStart(2, "0")}</i><div><b>${t}</b><span>${s}</span></div><em>${y}</em></li>`)
  .join("");

$("#achievements").innerHTML = achievements
  .map(([t, s], i) => `<li data-l><i>0${i + 1}</i><div>${t}<span>${s}</span></div></li>`)
  .join("");

$("#skillGroups").innerHTML = skillGroups
  .map(
    ([group, items]) =>
      `<div class="skill-group" data-l><p class="tag">${group}</p><div class="chips">${items.map((item) => `<span>${item}</span>`).join("")}</div></div>`
  )
  .join("");

$("#time").innerHTML = journey
  .map(([y, t, p, d], i) => `<li class="${i ? "" : "open"}" data-l><button type="button" aria-expanded="${!i}"><time>${y}</time><div><b>${t}</b><span>${p}</span></div><i>${i ? "+" : "−"}</i></button><p>${d}</p></li>`)
  .join("");

$("#mini").innerHTML = mini
  .map(([t, s], i) => `<li data-l><i>0${i + 1}</i><div>${t}<span>${s}</span></div></li>`)
  .join("");

$("#time").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const open = b.parentElement.classList.toggle("open");
  b.setAttribute("aria-expanded", String(open));
  const icon = b.querySelector("i");
  if (icon) icon.textContent = open ? "−" : "+";
});

/* work: tabs, search, cards */
let tab = "All";
let query = "";
const tabs = ["All", "Web App", "Engineering", "E-Commerce", "Python"];

function drawCards() {
  const found = projects.filter((p) => {
    const matchesTab = tab === "All" || p.c === tab;
    const haystack = `${p.t} ${p.c} ${p.d} ${p.tech.join(" ")}`.toLowerCase();
    return matchesTab && haystack.includes(query);
  });

  $("#cards").innerHTML =
    found
      .map(
        (p, i) => `
        <article class="card open" data-l>
          <div class="card__art">${p.art}<small>${p.c.toUpperCase()}</small></div>
          <div class="card__body">
            <div class="card__meta">
              <em>0${i + 1}</em>
              <div>
                <h3>${p.t}</h3>
                <span>${p.c} · ${p.y}</span>
              </div>
            </div>
            <p class="card__desc">${p.d}</p>
            ${p.tech.length ? `<ul class="card__tech" aria-label="Technologies used">${p.tech.map((tech) => `<li>${tech}</li>`).join("")}</ul>` : ""}
            <div class="card__actions">
              ${
                p.url
                  ? `<a class="btn card__btn" href="${p.url}" target="_blank" rel="noopener noreferrer">Live Demo <span>↗</span></a>`
                  : `<span class="card__note">Source available on request</span>`
              }
            </div>
          </div>
        </article>`
      )
      .join("") || `<p class="empty">Nothing matches that search.</p>`;

  $("#tabs")
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-selected", String(b.textContent === tab)));
}

$("#tabs").innerHTML = tabs.map((t) => `<button type="button" role="tab" data-l>${t}</button>`).join("");
$("#tabs").addEventListener("click", (e) => {
  if (e.target.matches("button")) {
    tab = e.target.textContent;
    drawCards();
  }
});
$("#search").addEventListener("input", (e) => {
  query = e.target.value.toLowerCase().trim();
  drawCards();
});
drawCards();

/* mobile nav toggle */
const headerNav = $(".nav");
const menuToggle = $("#menuToggle");
if (menuToggle && headerNav) {
  menuToggle.addEventListener("click", () => {
    const open = headerNav.classList.toggle("nav--open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "Close" : "Menu";
  });
  $("#primaryNav").addEventListener("click", (e) => {
    if (e.target.matches("a") && headerNav.classList.contains("nav--open")) {
      headerNav.classList.remove("nav--open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "Menu";
    }
  });
}

/* motion toggle + prefers-reduced-motion sync */
const motionBtn = $("#motion");
function setStillMode(off) {
  document.body.classList.toggle("still", off);
  motionBtn.textContent = off ? "Motion off" : "Motion on";
  motionBtn.setAttribute("aria-pressed", String(off));
  document.documentElement.style.scrollBehavior = off ? "auto" : "";
  if (off) window.dispatchEvent(new CustomEvent("kky:stop-build"));
}

if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setStillMode(true);
}

motionBtn.addEventListener("click", () => {
  setStillMode(!document.body.classList.contains("still"));
});

/* contact form opens mail client */
$("#ask").addEventListener("submit", (e) => {
  e.preventDefault();
  const body = e.target.msg.value.trim();
  location.href =
    "mailto:keshaboinakarthikyadav05@gmail.com?subject=" +
    encodeURIComponent("Portfolio Inquiry") +
    "&body=" +
    encodeURIComponent(body);
});
