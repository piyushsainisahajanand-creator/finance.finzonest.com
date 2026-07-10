// Rewarded ad disabled — redirection preserved.
// Clicking a .watchAdButton now navigates directly to its data-target,
// without loading GPT or showing a rewarded ad.

const navigationEntries = performance.getEntriesByType("navigation");
if (navigationEntries.length > 0 && navigationEntries[0].type === "reload") {
  sessionStorage.removeItem("adShown");
}

function wireWatchAdButtons() {
  document.querySelectorAll(".watchAdButton").forEach((button) => {
    button.onclick = (e) => {
      const targetUrl = button.getAttribute("data-target");
      if (targetUrl) {
        e.preventDefault();
        window.location.href = targetUrl;
      }
    };
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", wireWatchAdButtons);
} else {
  wireWatchAdButtons();
}
