const dialog = document.querySelector("#registration-dialog");
const title = document.querySelector("#dialog-title");
const form = document.querySelector("#registration-form");

document.querySelectorAll("[data-opportunity], .register-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    if (!dialog) return;
    const opportunity = button.dataset.opportunity || "Volunteer Opportunity";
    if (title) title.textContent = `Register for ${opportunity}`;
    dialog.showModal();
  });
});

document.querySelector("#dialog-cancel")?.addEventListener("click", () => dialog?.close());

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(form).get("name");
  dialog.close();
  form.reset();
  alert(`Registration submitted${name ? ` for ${name}` : ""}. Thank you for volunteering!`);
});

const organizationDialog = document.querySelector("#organization-dialog");
const organizationForm = document.querySelector("#organization-form");
const organizationTitle = document.querySelector("#organization-dialog-title");
const organizationDescription = document.querySelector("#organization-dialog-description");

document.querySelectorAll(".organization-action").forEach((button) => {
  button.addEventListener("click", () => {
    if (!organizationDialog) return;
    const action = button.dataset.action || "Organization update";
    if (organizationTitle) organizationTitle.textContent = action;
    if (organizationDescription) {
      organizationDescription.textContent = action === "Update organization profile"
        ? "Update the organization's public contact and program details."
        : "Enter the details for this organization update.";
    }
    organizationDialog.showModal();
  });
});

document.querySelector(".organization-cancel")?.addEventListener("click", () => organizationDialog?.close());

organizationForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  organizationDialog.close();
  organizationForm.reset();
  alert("Organization update saved successfully.");
});

document.querySelectorAll(".dashboard-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".dashboard-tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

const joinOrganizationDialog = document.querySelector("#join-organization-dialog");
const joinOrganizationForm = document.querySelector("#join-organization-form");

document.querySelector("#join-organization-button")?.addEventListener("click", () => {
  joinOrganizationDialog?.showModal();
});

document.querySelector("#join-cancel")?.addEventListener("click", () => {
  joinOrganizationDialog?.close();
});

joinOrganizationForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const organization = new FormData(joinOrganizationForm).get("organization");
  joinOrganizationDialog.close();
  joinOrganizationForm.reset();
  alert(`Application submitted${organization ? ` for ${organization}` : ""}. Thank you for joining VoluNet!`);
});

const tourSteps = [
  {
    page: "index.html",
    target: "#tour-home .hero-copy",
    title: "Welcome to VoluNet",
    description: "VoluNet brings volunteers, community organizations, donors, and local partners together. This quick tour shows you how to find ways to help."
  },
  {
    page: "index.html",
    target: ".main-nav",
    title: "Find your way around",
    description: "Use the navigation to explore volunteer opportunities, donation requests, community partners, and participation tracking."
  },
  {
    page: "volunteers.html",
    target: "#tour-opportunities .opportunity-list",
    title: "Explore volunteer opportunities",
    description: "Browse sample activities and see what each one involves, when and where it happens, the skills needed, and how many volunteers are wanted. Select an opportunity to register."
  },
  {
    page: "volunteers.html",
    target: "#tour-profile .points-strip",
    title: "Track your volunteer journey",
    description: "Your volunteer area brings together applications, completed activities, attendance, points, partner discounts, and your digital volunteer ID."
  },
  {
    page: "donations.html",
    target: "#tour-requests .request-grid",
    title: "Support community requests",
    description: "Organizations can request financial or material assistance. Check each request's purpose, what is needed, and whether it is open, partially fulfilled, or fulfilled."
  },
  {
    page: "partnerships.html",
    target: "#tour-partner .notice-box",
    title: "Connect an organization",
    description: "Community organizations can join the network to share their programs and reach volunteers, donors, and potential partners."
  },
  {
    page: "monitoring.html",
    target: "#tour-dashboard .dashboard-grid",
    title: "See the organization dashboard",
    description: "Organizations can review active opportunities, volunteer registrations, attendance, and the status of assistance requests."
  },
  {
    page: "monitoring.html",
    target: "#tour-dashboard-tools .opportunity-actions",
    title: "Manage activities and requests",
    description: "The dashboard includes tools to create opportunities, post assistance requests, and update an organization's profile. That's the VoluNet tour—you're ready to explore!"
  }
];

const tourStepKey = "volunet-tour-step";
const tourSeenKey = "volunet-tour-seen";
let activeTourStep = null;
let tourTarget = null;

function clearTourUI() {
  document.querySelector(".tour-card")?.remove();
  document.querySelector(".tour-scrim")?.remove();
  tourTarget?.classList.remove("tour-spotlight");
  tourTarget = null;
}

function showTourReplay() {
  if (document.querySelector(".tour-replay")) return;
  const replayButton = document.createElement("button");
  replayButton.className = "tour-replay";
  replayButton.type = "button";
  replayButton.textContent = "Take a site tour";
  replayButton.addEventListener("click", () => renderTourStep(0));
  document.body.append(replayButton);
}

function finishTour() {
  clearTourUI();
  activeTourStep = null;
  localStorage.setItem(tourSeenKey, "true");
  localStorage.removeItem(tourStepKey);
  showTourReplay();
}

function renderTourStep(stepIndex) {
  if (stepIndex >= tourSteps.length) {
    finishTour();
    return;
  }

  document.querySelector(".tour-replay")?.remove();
  const step = tourSteps[stepIndex];
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  localStorage.setItem(tourStepKey, String(stepIndex));
  if (currentPage !== step.page) {
    window.location.assign(step.page);
    return;
  }

  clearTourUI();
  activeTourStep = stepIndex;
  tourTarget = document.querySelector(step.target);
  if (tourTarget) {
    tourTarget.classList.add("tour-spotlight");
    tourTarget.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    console.error(`VoluNet tour target was not found: ${step.target}`);
  }

  const scrim = document.createElement("div");
  scrim.className = "tour-scrim";
  scrim.setAttribute("aria-hidden", "true");

  const card = document.createElement("section");
  card.className = "tour-card";
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-modal", "true");
  card.setAttribute("aria-labelledby", "tour-title");
  card.setAttribute("aria-describedby", "tour-description");

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = stepIndex === 0 ? "Your first visit" : "VoluNet site tour";
  const heading = document.createElement("h2");
  heading.id = "tour-title";
  heading.textContent = step.title;
  const description = document.createElement("p");
  description.id = "tour-description";
  description.textContent = step.description;
  const progress = document.createElement("span");
  progress.className = "tour-progress";
  progress.textContent = `Step ${stepIndex + 1} of ${tourSteps.length}`;

  const controls = document.createElement("div");
  controls.className = "tour-controls";
  const skipButton = document.createElement("button");
  skipButton.className = "button tour-skip";
  skipButton.type = "button";
  skipButton.textContent = "Skip tour";
  skipButton.addEventListener("click", finishTour);

  const previousButton = document.createElement("button");
  previousButton.className = "button button-outline-action";
  previousButton.type = "button";
  previousButton.textContent = "Back";
  previousButton.disabled = stepIndex === 0;
  previousButton.addEventListener("click", () => renderTourStep(stepIndex - 1));

  const nextButton = document.createElement("button");
  nextButton.className = "button button-dark";
  nextButton.type = "button";
  nextButton.textContent = stepIndex === 0 ? "Start tour" : stepIndex === tourSteps.length - 1 ? "Finish tour" : "Next";
  nextButton.addEventListener("click", () => renderTourStep(stepIndex + 1));

  controls.append(skipButton, previousButton, nextButton);
  card.append(eyebrow, heading, description, progress, controls);
  document.body.append(scrim, card);
  nextButton.focus();
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeTourStep !== null) finishTour();
});

const savedTourStep = localStorage.getItem(tourStepKey);
if (savedTourStep !== null) {
  const parsedStep = Number(savedTourStep);
  renderTourStep(Number.isInteger(parsedStep) && parsedStep >= 0 && parsedStep < tourSteps.length ? parsedStep : 0);
} else if (localStorage.getItem(tourSeenKey) !== "true") {
  renderTourStep(0);
} else {
  showTourReplay();
}
