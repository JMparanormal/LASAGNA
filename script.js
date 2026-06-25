const WHATSAPP_PHONE = "421900000000";

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const form = document.querySelector("[data-reservation-form]");
const year = document.querySelector("[data-year]");

if (year) year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 10);
});

navToggle?.addEventListener("click", () => {
  const opened = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(opened));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function formatDate(dateValue) {
  if (!dateValue) return "";
  const date = new Date(`${dateValue}T00:00:00`);
  return new Intl.DateTimeFormat("sk-SK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Dobrý deň, chcem si rezervovať stôl v Lasagne Maestro.",
    `Meno: ${data.get("name")}`,
    `Telefón: ${data.get("phone")}`,
    `Dátum: ${formatDate(data.get("date"))}`,
    `Čas: ${data.get("time")}`,
    `Počet osôb: ${data.get("people")}`,
    `Miesto: ${data.get("place")}`,
    `Poznámka: ${data.get("note") || "Bez poznámky"}`
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
