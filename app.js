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
