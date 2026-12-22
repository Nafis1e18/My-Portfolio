"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const menuToggle = $(".menu-toggle");
const navigation = $("#navigation");

function setMenu(open) {
  navigation.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuToggle.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
}
menuToggle.addEventListener("click", () => {
  const open = !navigation.classList.contains("open");
  setMenu(open);
  if (open) navigation.querySelector("a").focus({ preventScroll: true });
});
document.addEventListener("click", (event) => {
  if (navigation.classList.contains("open") && !menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
navigation.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !navigation.contains(event.relatedTarget) && event.relatedTarget !== menuToggle) setMenu(false);
});
const navLinks = $$("nav a, .contact-link");
const sections = navLinks.map((link) => $(link.hash));
function highlightSection() {
  const current = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
    ? sections.length - 1
    : sections.findLastIndex((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
  navLinks.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
highlightSection();

$$("dialog").forEach((dialog) => {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
function showDialog(dialog) {
  dialog.showModal();
  dialog.scrollTop = 0;
}

const photos = $$(".viewer img");
const photoButtons = $$(".photo-choices button");
function selectPhoto(index) {
  photos.forEach((image, i) => {
    image.hidden = index !== i;
    photoButtons[i].setAttribute("aria-pressed", String(index === i));
  });
}
$(".photo-open").addEventListener("click", () => {
  selectPhoto(0);
  showDialog($("#photos"));
});
photoButtons.forEach((button, i) => button.addEventListener("click", () => selectPhoto(i)));

$("#paper-open").addEventListener("click", () => showDialog($("#paper-dialog")));

// Table IV. Each pair gives Q50 pinball loss for the stack and naive persistence.
const forecasts = [
  ["Cucumber", 2.9414, 6.2500],
  ["Sweet pumpkin", 0.5949, 2.3806],
  ["Garlic", 7.9807, 17.5099],
  ["Green chili", 2.5498, 5.2898],
  ["Chickpea", 0.9948, 2.3439]
];
const maxLoss = Math.max(...forecasts.flatMap((row) => row.slice(1)));
for (const [crop, stack, baseline] of forecasts) {
  const row = document.createElement("div");
  row.className = "plot-row";
  row.textContent = crop;
  const bars = document.createElement("div");
  bars.className = "bars";
  for (const [label, value] of [["Ensemble", stack], ["Last observed price", baseline]]) {
    const bar = document.createElement("span");
    bar.textContent = value.toFixed(4);
    bar.setAttribute("aria-label", label + " " + bar.textContent);
    bar.style.setProperty("--size", value / maxLoss);
    bars.append(bar);
  }
  row.append(bars);
  $("#plot").append(row);
}

const citation = 'S. Roy, N. Islam, N. Ahmed, M. E. Arafat, and M. N. Akter, “' + $("#paper-title").textContent +
  ',” 29th International Conference on Computer and Information Technology (ICCIT), Cox’s Bazar, Bangladesh, Dec. 18–20, 2026, paper 2937.';
$("#citation").dataset.copy = citation;
$$("[data-copy]").forEach((button) => {
  const label = button.querySelector("span");
  label.setAttribute("aria-live", "polite");
  const original = label.textContent;
  let timeout;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      label.textContent = "Copied!";
      clearTimeout(timeout);
      timeout = setTimeout(() => { label.textContent = original; }, 2300);
    } catch {
      window.prompt("Copy this text", button.dataset.copy);
    }
  });
});

// A course and its accompanying assessment count as one credential.
const coursera = "https://coursera.org/verify/";
const edge = "https://training.edge.gov.bd/certificate-validation?certificate_no=EDGE-DSTS-";
const certificates = [
  ["architecture", "B-TopSE Architecture Practitioner", "B-TopSE · JICA, BCC & BASIS", "Oct 2026", "software", "https://wallet.openbadge.net/public/credential/8d0dad22-1fe0-880d-86c8-01a29c3573f9"],
  ["deep-learning", "Deep Learning Specialization", "DeepLearning.AI", "Aug 2026", "ml", coursera + "specialization/YS7ZLMUEWEOK"],
  ["ml_stanford_certificate", "Machine Learning Specialization", "Stanford Online & DeepLearning.AI", "May 2026", "ml", coursera + "specialization/4HY6ED0F5XOZ"],
  ["cloud-essentials", "AWS SimuLearn: Cloud Computing Essentials", "AWS Training & Certification", "May 2026", "software"],
  ["sequence-models", "Sequence Models", "DeepLearning.AI", "Aug 2026", "ml", coursera + "HVM24EJV7EP8"],
  ["convolutional-networks", "Convolutional Neural Networks", "DeepLearning.AI", "Aug 2026", "ml", coursera + "FOMO0A316KAY"],
  ["july-hackathon", "July Hackathon 2026 · Team Lead", "JRA Foundation", "Jul 2026", "community"],
  ["structuring-ml", "Structuring Machine Learning Projects", "DeepLearning.AI", "Jul 2026", "ml", coursera + "5H3FALPPO425"],
  ["improving-neural-networks", "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization", "DeepLearning.AI", "Jun 2026", "ml", coursera + "9WPCDB8OFHAK"],
  ["neural-networks", "Neural Networks and Deep Learning", "DeepLearning.AI", "Jun 2026", "ml", coursera + "A0M186ED33F8"],
  ["python_certificate", "CS105: Introduction to Python", "Saylor Academy", "Mar 2026", "software", "https://learn.saylor.org/admin/tool/certificate/index.php?code=1306545023NA"],
  ["EDGE_Database", "Database (MySQL, Oracle & SQL)", "EDGE · Bangladesh Computer Council", "Mar 2026", "software", edge + "127-7708-00015"],
  ["EDGE_Mobile_App_Development", "Mobile App Development", "EDGE · Bangladesh Computer Council", "Oct 2025", "software", edge + "114-10088-00007"],
  ["sql_hackerrank_certificate", "SQL (Intermediate)", "HackerRank", "Dec 2024", "software"],
  ["data-science", "Data Science & Machine Learning with Python", "Ostad", "Batch 51", "ml"],
  ["RYLA", "Rotary Youth Leadership Award", "Rotary International · District 3281", "Dec 2022", "community"]
];
const gallery = $("#credentials");
const moreButton = $("#show-all");
const filterButtons = $$(".filters button");
let category = "all";
let expanded = false;

function showCredential([file, title, issuer, , , url]) {
  $("#certificate-title").textContent = title;
  $("#certificate-preview").src = "certificates/" + file + ".jpg";
  $("#certificate-preview").alt = title + " issued to Nafis Ahmed by " + issuer;
  $("#certificate-pdf").href = "certificates/" + file + ".pdf";
  $("#verify").hidden = !url;
  if (url) $("#verify").href = url;
  else $("#verify").removeAttribute("href");
  showDialog($("#certificate-dialog"));
}

function renderCertificates() {
  const matches = certificates.filter((entry) => category === "all" || entry[4] === category);
  const visible = expanded ? matches : matches.slice(0, 4);
  gallery.replaceChildren();
  for (const entry of visible) {
    const [file, title, issuer, date] = entry;
    const button = document.createElement("button");
    button.className = "credential";
    button.setAttribute("aria-haspopup", "dialog");
    const image = new Image();
    image.loading = "lazy";
    image.src = "certificates/" + file + ".jpg";
    image.alt = "";
    const description = document.createElement("span");
    const heading = document.createElement("strong");
    heading.textContent = title;
    const info = document.createElement("small");
    info.textContent = issuer + " · " + date;
    description.append(heading, info);
    button.append(image, description);
    button.addEventListener("click", () => showCredential(entry));
    gallery.append(button);
  }
  $("#count").textContent = visible.length + " of " + matches.length;
  moreButton.hidden = matches.length <= 4;
  moreButton.setAttribute("aria-expanded", String(expanded));
  moreButton.textContent = expanded ? "Show fewer" : "Show all " + matches.length + " certificates";
}
filterButtons.forEach((button) => button.addEventListener("click", () => {
  category = button.dataset.category;
  expanded = category !== "all";
  filterButtons.forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
  renderCertificates();
}));
moreButton.addEventListener("click", () => {
  expanded = !expanded;
  renderCertificates();
  if (expanded) gallery.children[4]?.focus({ preventScroll: true });
  else $("#certificates").scrollIntoView();
});
renderCertificates();
