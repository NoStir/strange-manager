"use strict";
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const status = document.querySelector("#copy-status");
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = "Checksum copied.";
    } catch {
      status.textContent = "Select and copy the checksum shown above.";
    }
    status.classList.add("visible");
    window.clearTimeout(window.strangeCopyTimeout);
    window.strangeCopyTimeout = window.setTimeout(() => status.classList.remove("visible"), 3500);
  });
});
