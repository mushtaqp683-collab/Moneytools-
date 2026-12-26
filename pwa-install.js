"use strict";

let deferredPrompt = null;

const header = document.querySelector("header");
const logo = header?.querySelector(".site-logo");

if (header && logo && !document.getElementById("moneytools-install")) {
  const installButton = document.createElement("button");
  installButton.id = "moneytools-install";
  installButton.type = "button";
  installButton.textContent = "↓ Download MoneyTools App";

  Object.assign(installButton.style, {
    display: "block",
    width: "min(100%, 320px)",
    minHeight: "50px",
    margin: "16px auto 0",
    padding: "12px 18px",
    border: "0",
    borderRadius: "9px",
    background: "#123c69",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer"
  });

  const status = document.createElement("p");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.style.fontSize = "13px";
  status.style.marginTop = "8px";
  status.hidden = true;

  logo.insertAdjacentElement("afterend", installButton);
  installButton.insertAdjacentElement("afterend", status);

  function showMessage(message) {
    status.textContent = message;
    status.hidden = false;
  }

  function isInstalled() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }

  if (isInstalled()) {
    installButton.textContent = "Open MoneyTools App";
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installButton.textContent = "Open MoneyTools App";
    showMessage("MoneyTools is installed successfully.");
  });

  installButton.addEventListener("click", async () => {
    if (isInstalled()) {
      window.location.href = "/";
      return;
    }

    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;

      if (choice.outcome === "accepted") {
        showMessage("MoneyTools installation started.");
      } else {
        showMessage("Installation was cancelled. You can try again later.");
      }

      deferredPrompt = null;
      return;
    }

    showMessage(
      "To install MoneyTools, open your browser menu and choose Install app or Add to Home screen."
    );
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .catch((error) => console.warn("PWA registration failed:", error));
  });
}
