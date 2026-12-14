const MOBILE_QUERY = "(max-width: 991px)"; // match your breakpoint

export function InitTabs(root: HTMLElement) {
  const tabGroups = root.querySelectorAll<HTMLElement>(".tabbed-content");

  tabGroups.forEach((container) => {
    if (container.dataset.tabsInit === "true") return;
    container.dataset.tabsInit = "true";

    const tabs = container.querySelector<HTMLElement>(".tabs");
    if (!tabs) return;

    const links = Array.from(tabs.querySelectorAll<HTMLAnchorElement>("a"));
    const items = Array.from(container.querySelectorAll<HTMLElement>(".item"));
    if (!links.length || !items.length) return;

    const mq = window.matchMedia(MOBILE_QUERY);

    // Create accordion buttons if missing
    items.forEach((item, index) => {
      if (item.querySelector(".accordion-title")) return;

      const label =
        links.find((l) => l.getAttribute("href") === `#${item.id}`)
          ?.textContent?.trim() ??
        item.dataset.title ??
        `Item ${index + 1}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "accordion-title";
      btn.textContent = label;
      btn.setAttribute("aria-controls", item.id);
      item.insertBefore(btn, item.firstChild);
    });

    const idOf = (link: HTMLAnchorElement) =>
      link.getAttribute("href")?.replace("#", "") ?? null;

    const firstId = idOf(links[0]);
    const defaultLink =
      links.find((l) => l.classList.contains("active")) ?? links[0];

    let activeId: string | null = idOf(defaultLink);

    // Single render function: all show/hide is done here
    const render = () => {
      const mobile = mq.matches;

      // Desktop must always have one open tab
      if (!mobile && !activeId) activeId = firstId;

      tabs.style.display = mobile ? "none" : "";

      links.forEach((link) => {
        link.classList.toggle("active", idOf(link) === activeId);
      });

      items.forEach((item) => {
        const isActive = item.id === activeId;
        const btn = item.querySelector<HTMLElement>(".accordion-title");
        const content = item.querySelector<HTMLElement>(".item-content");

        item.classList.toggle("active", isActive);

        if (btn) {
          btn.hidden = !mobile; // hidden on desktop, visible on mobile
          btn.style.display = mobile ? "block" : "none";
          btn.setAttribute("aria-expanded", String(isActive));
        }

        if (mobile) {
          // Accordion: every item header visible, only content collapses
          item.style.display = "block";
          if (content) content.style.display = isActive ? "block" : "none";
        } else {
          // Tabs: only the active item visible
          item.style.display = isActive ? "block" : "none";
          if (content) content.style.display = "block";
        }
      });
    };

    render();

    // Re-render when crossing the breakpoint
    const onChange = () => render();
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange); // older Safari

    // Delegated clicks
    container.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      // Desktop tabs
      const link = target.closest<HTMLAnchorElement>(".tabs a");
      if (link && container.contains(link)) {
        e.preventDefault();
        if (mq.matches) return;
        activeId = idOf(link);
        render();
        return;
      }

      // Mobile accordion
      const btn = target.closest<HTMLButtonElement>(".accordion-title");
      if (btn && container.contains(btn)) {
        if (!mq.matches) return;
        const item = btn.closest<HTMLElement>(".item");
        if (!item) return;
        activeId = activeId === item.id ? null : item.id;
        render();
      }
    });
  });
}