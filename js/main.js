(function () {
  const toggle = document.getElementById("ksignToggle");
  const content = document.getElementById("ksignContent");
  const appContainer = document.getElementById("ksignApps");

  function handleScroll() {
    document.querySelectorAll(".slide-up").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
        element.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (toggle && content) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      content.classList.toggle("is-collapsed", expanded);
    });
  }

  if (!appContainer) return;

  function showEmptyState(message) {
    appContainer.replaceChildren();

    const empty = document.createElement("div");
    empty.className = "empty-state";

    const icon = document.createElement("span");
    icon.className = "empty-state-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "+";

    const title = document.createElement("strong");
    title.textContent = message;

    const description = document.createElement("p");
    description.textContent = "There are no apps published yet. Check back later for KSign installation links.";

    const count = document.createElement("span");
    count.className = "empty-count";
    count.textContent = "0 APPS AVAILABLE";

    empty.append(icon, title, description, count);
    appContainer.appendChild(empty);
  }

  function createAppCard(app) {
    const item = document.createElement("article");
    item.className = "ksign-item";

    const details = document.createElement("div");
    details.className = "ksign-info";

    const name = document.createElement("strong");
    name.className = "app-name";
    name.textContent = app.displayName || app.appName || "KSign";

    const certificate = document.createElement("span");
    certificate.textContent = app.certName ? `Certificate: ${app.certName}` : "Certificate details unavailable";

    const status = document.createElement("span");
    const isSigned = app.status === "signed";
    status.className = `app-status ${isSigned ? "is-signed" : "is-revoked"}`;
    status.textContent = isSigned ? "Signed" : "Unavailable";

    details.append(name, certificate, status);
    item.appendChild(details);

    if (isSigned && app.plist) {
      const install = document.createElement("a");
      install.className = "pill-btn blue install-btn";
      install.textContent = "Install";
      install.href = `itms-services://?action=download-manifest&url=${encodeURIComponent(new URL(`plists/ksign/${app.plist}`, document.baseURI).href)}`;
      item.appendChild(install);
    }

    return item;
  }

  async function loadKSignApps() {
    try {
      const response = await fetch("backend/apps.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`App list returned ${response.status}`);

      const apps = await response.json();
      if (!Array.isArray(apps)) throw new Error("App list is not an array");

      const ksignApps = apps
        .filter((app) => app && (app.appName === "KSign" || app.platform === "ksign"))
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      appContainer.replaceChildren();
      if (ksignApps.length === 0) {
        showEmptyState("KSign downloads are coming soon");
        return;
      }

      ksignApps.forEach((app) => appContainer.appendChild(createAppCard(app)));
    } catch (error) {
      console.error("Unable to load KSign apps:", error);
      showEmptyState("KSign downloads are coming soon");
    }
  }

  loadKSignApps();
})();
