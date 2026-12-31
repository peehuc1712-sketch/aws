(function () {
  const sidebar = document.getElementById("pvSidebar");
  const toggleBtn = document.getElementById("pvSidebarToggle");

  if (sidebar && toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const expanded = sidebar.classList.toggle("expanded");
      toggleBtn.setAttribute("aria-expanded", String(expanded));
    });
  }

  document.querySelectorAll('[data-pv-noop]').forEach((el) => {
    el.addEventListener("click", (e) => e.preventDefault());
  });

  // Optional modal controller (Exam Appointment History page)
  const modal = document.getElementById("examInfoModal");
  const closeBtn = document.getElementById("examInfoCloseBtn");
  const learnMoreBtn = document.getElementById("learnMoreBtn");

  if (modal) {
    function openModal() {
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
      if (learnMoreBtn) learnMoreBtn.focus();
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    if (learnMoreBtn) {
      learnMoreBtn.addEventListener("click", openModal);
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });

    // Match initial state when modal is visible on load
    if (!modal.classList.contains("hidden")) {
      document.body.style.overflow = "hidden";
    }
  }
})();
