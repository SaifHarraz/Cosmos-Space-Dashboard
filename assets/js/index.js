import { fetchAPOD, fetchPlanets, fetchLaunches } from './render.js';

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
const sidebarToggle = document.getElementById("sidebar-toggle");
const sidebar = document.getElementById("sidebar");

let loadedPlanets = false;
let loadedLaunches = false;

function activateTab(target) {
  sections.forEach(section => {
    if (section.getAttribute("data-section") === target) {
      section.classList.remove("hidden");
    } else {
      section.classList.add("hidden");
    }
  });

  navLinks.forEach(link => {
    if (link.getAttribute("data-section") === target) {
      link.classList.add("bg-blue-500/10", "text-blue-400");
      link.classList.remove("text-slate-300", "hover:bg-slate-800");
    } else {
      link.classList.add("text-slate-300", "hover:bg-slate-800");
      link.classList.remove("bg-blue-500/10", "text-blue-400");
    }
  });

  if (target === "today-in-space") {
    // Only fetching if there is no image (preventing refetch on every tab switch)
    const imgEl = document.getElementById("apod-image");
    if (imgEl && imgEl.src.includes("placeholder")) {
      fetchAPOD();
    } else if (!document.getElementById("apod-image-container")) {
        // Fallback for new HTML component structure
        fetchAPOD();
    }
  }

  if (target === "planets" && !loadedPlanets) {
    fetchPlanets();
    loadedPlanets = true;
  }

  if (target === "launches" && !loadedLaunches) {
    fetchLaunches();
    loadedLaunches = true;
  }
}

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("data-section");
    activateTab(target);
    if (window.innerWidth < 1024) {
      sidebar.classList.remove("sidebar-open");
    }
  });
});

if (sidebarToggle) {
  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-open");
  });
}

const loadDateBtn = document.getElementById("load-date-btn");
if (loadDateBtn) {
  loadDateBtn.addEventListener("click", () => {
    const dateInput = document.getElementById("apod-date-input");
    if (dateInput && dateInput.value) {
      fetchAPOD(dateInput.value);
    }
  });
}

const todayApodBtn = document.getElementById("today-apod-btn");
if (todayApodBtn) {
  todayApodBtn.addEventListener("click", () => {
    fetchAPOD();
  });
}

const dateInputWrapper = document.querySelector(".date-input-wrapper");
const dateInput = document.getElementById("apod-date-input");
if (dateInputWrapper && dateInput) {
  dateInput.addEventListener("change", (e) => {
    const d = new Date(e.target.value + "T00:00:00");
    if (!isNaN(d.getTime())) {
      const formatted = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      dateInputWrapper.setAttribute("data-date", formatted);
    }
  });
}

activateTab("today-in-space");
