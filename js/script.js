// Contact details. Jo field khali ho, us ka button ya icon website par nazar nahi aata.
const CONTACT = {
  email: "aisolutionsbynaveed07@gmail.com",
  whatsapp: "923046973671"   // country code ke saath, sirf digits
};

// Social profiles ke poore links, e.g. "https://www.instagram.com/yourname"
const SOCIAL = {
  facebook: "",
  instagram: "",
  linkedin: "https://www.linkedin.com/in/muhammad-naveed07",
  youtube: ""
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

$("#year").textContent = new Date().getFullYear();

$$("[data-social]").forEach(a => {
  const url = SOCIAL[a.dataset.social];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.hidden = true;
  }
});

// Mobile menu
const menuBtn = $(".menu-btn");
const nav = $("#nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Services menu: click opens the four services, click a service to see what is inside it
const servicesBtn = $(".nav-top");
const servicesMenu = $("#services-menu");
const serviceItems = $$(".drop-item", servicesMenu);

function openSub(button) {
  serviceItems.forEach(item => {
    const open = item === button;
    item.setAttribute("aria-expanded", open);
    $(`#${item.getAttribute("aria-controls")}`).hidden = !open;
  });
}
function setServices(open) {
  servicesMenu.hidden = !open;
  servicesBtn.setAttribute("aria-expanded", open);
  if (open) openSub(null);
}
servicesBtn.addEventListener("click", () => setServices(servicesMenu.hidden));
serviceItems.forEach(item => item.addEventListener("click", () =>
  openSub(item.getAttribute("aria-expanded") === "true" ? null : item)));
servicesMenu.addEventListener("click", e => { if (e.target.closest("a")) setServices(false); });
document.addEventListener("click", e => { if (!e.target.closest(".has-menu")) setServices(false); });
menuBtn.addEventListener("click", () => setServices(false));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !servicesMenu.hidden) {
    setServices(false);
    servicesBtn.focus();
  }
});

// Active menu link
const links = $$("#nav > a, #nav .nav-top");
const sections = links.map(a => $(a.getAttribute("href") || a.dataset.section));
function onScroll() {
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= 140) current = i; });
  if (document.documentElement.scrollHeight - innerHeight - scrollY < 4) current = links.length - 1;
  links.forEach((a, i) => a.classList.toggle("active", i === current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Typing effect for the role line
const roles = ["Web Designer", "Creative Designer", "Video & Photo Editor"];
const roleLine = $("#role");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let index = 0, length = roles[0].length, deleting = true;
  const tick = () => {
    length += deleting ? -1 : 1;
    if (length === 0) { deleting = false; index = (index + 1) % roles.length; }
    roleLine.textContent = roles[index].slice(0, length);
    let wait = deleting ? 40 : 85;
    if (!deleting && length === roles[index].length) { deleting = true; wait = 1800; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2000);
}

// Show the other projects
const viewAll = $("#view-all");
viewAll.addEventListener("click", () => {
  const open = viewAll.getAttribute("aria-expanded") !== "true";
  viewAll.setAttribute("aria-expanded", open);
  $$(".project.extra").forEach(p => p.hidden = !open);
  viewAll.firstChild.textContent = open ? "Show fewer " : "View all projects ";
});

// Project popup
const modal = $("#modal");
$$("button.project").forEach(p => p.addEventListener("click", () => {   // website cards are links to work.html
  $("#m-title").textContent = p.dataset.title;
  $("#m-text").textContent = p.dataset.text;
  $("#m-points").replaceChildren(...p.dataset.points.split("|").map(text => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  }));
  $("#m-cta").dataset.service = p.dataset.service;
  modal.showModal();
}));
$(".close", modal).addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
$("#m-cta").addEventListener("click", () => modal.close());

// Contact form
const form = $("#form");
const statusLine = $("#status");

// Service cards and the popup button pre-select the service in the form
let autoMessage = "";
document.addEventListener("click", e => {
  const link = e.target.closest("a[data-service]");
  if (!link) return;
  form.elements.service.value = link.dataset.service;

  // items picked from the menu also start the message, without overwriting typed text
  const message = form.elements.message;
  if (link.dataset.item && (!message.value || message.value === autoMessage)) {
    autoMessage = `I am interested in ${link.dataset.item}. `;
    message.value = autoMessage;
  }
});

function focusForm() {
  form.scrollIntoView({ block: "center" });
  form.elements.name.focus({ preventScroll: true });
}

function openWhatsApp(text) {
  window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

$("#btn-message").addEventListener("click", focusForm);
$("#btn-contact").addEventListener("click", focusForm);
$("#btn-call").addEventListener("click", () => {
  if (CONTACT.whatsapp) return openWhatsApp("Hi Naveed, I would like to request a call.");
  form.elements.message.value = "I would like to request a call. The best time to reach me is: ";
  focusForm();
});

function readForm() {
  if (!form.checkValidity()) {
    statusLine.textContent = "Please fill in your name, contact and message.";
    $(":invalid", form).focus();
    return null;
  }
  const d = Object.fromEntries(new FormData(form));
  return { ...d, body: `Name: ${d.name}\nContact: ${d.reply}\nService: ${d.service}\n\n${d.message}` };
}

$("#btn-whatsapp").addEventListener("click", () => {
  const d = readForm();
  if (!d) return;
  openWhatsApp(d.body);
  statusLine.textContent = "WhatsApp is opening with your message ready to send.";
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = readForm();
  if (!d) return;
  const body = d.body;

  if (CONTACT.email) {
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Project enquiry: " + d.service)}&body=${encodeURIComponent(body)}`;
    const gmail = document.createElement("a");
    gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${encodeURIComponent("Project enquiry: " + d.service)}&body=${encodeURIComponent(body)}`;
    gmail.target = "_blank";
    gmail.rel = "noopener";
    gmail.textContent = "open it in Gmail";
    statusLine.replaceChildren("Your email app is opening. Nothing happened? You can ", gmail, ` or write to ${CONTACT.email}.`);
  } else if (CONTACT.whatsapp) {
    openWhatsApp(body);
    statusLine.textContent = "WhatsApp is opening with your message ready to send.";
  } else {
    statusLine.textContent = "Preview only: contact details are not set up yet, so nothing was sent.";
  }
});
