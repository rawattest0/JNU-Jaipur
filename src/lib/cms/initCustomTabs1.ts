
export function CustomTabs1(root: HTMLElement): () => void {
  const cleanups: (() => void)[] = [];

  const containers = root.querySelectorAll<HTMLElement>(".custom-tabs-1");
  const isMobile = window.matchMedia("(max-width: 991px)");

  containers.forEach((container) => {
    const contents = Array.from(
      container.querySelectorAll<HTMLElement>(".home_tab_content")
    );

    const tabs = Array.from(
      container.querySelectorAll<HTMLElement>("ul.home_tabs li")
    );

    const drawers = Array.from(
      container.querySelectorAll<HTMLElement>(".tab_drawer_heading")
    );

    if (!contents.length) return;

    let currentAnimation: Animation | null = null;
    let activeRel: string | null = null;

    const hideAll = () => {
      contents.forEach((content) => {
        content.style.display = "none";
      });
    };

    const fadeIn = (el: HTMLElement) => {
      currentAnimation?.cancel();
      el.style.display = "block";

      if (typeof el.animate === "function") {
        currentAnimation = el.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          {
            duration: 400,
            easing: "ease",
          }
        );
      }
    };

    // Update active classes
    const updateActive = (rel: string | null) => {
      tabs.forEach((tab) => {
        tab.classList.toggle(
          "home_active",
          !!rel && tab.getAttribute("rel") === rel
        );
      });

      drawers.forEach((drawer) => {
        const parent = drawer.closest<HTMLElement>(".tab_contbx");

        if (parent) {
          parent.classList.toggle(
            "d_active",
            !!rel && drawer.getAttribute("rel") === rel
          );
        }

        drawer.classList.remove("d_active");
      });
    };

    const activate = (
      rel: string | null,
      animate = true,
      toggle = false
    ) => {
      if (!rel) return;

      const target = contents.find((content) =>
        content.classList.contains(rel)
      );

      if (!target) return;

      // Mobile accordion toggle
      if (isMobile.matches && toggle && activeRel === rel) {
        currentAnimation?.cancel();
        hideAll();
        activeRel = null;
        updateActive(null);
        return;
      }

      hideAll();

      if (animate) {
        fadeIn(target);
      } else {
        currentAnimation?.cancel();
        target.style.display = "block";
      }

      activeRel = rel;
      updateActive(rel);
    };

    const getFirstRel = () =>
      tabs[0]?.getAttribute("rel") ??
      drawers[0]?.getAttribute("rel") ??
      null;

    // Initial state
    const initialize = () => {
      const firstRel = getFirstRel();

      hideAll();
      currentAnimation?.cancel();

      if (firstRel) {
        const firstContent = contents.find((content) =>
          content.classList.contains(firstRel)
        );

        if (firstContent) {
          firstContent.style.display = "block";
          activeRel = firstRel;
          updateActive(firstRel);
        }
      }
    };

    initialize();

    // Desktop tab clicks
    tabs.forEach((tab) => {
      const handler = () => {
        if (isMobile.matches) return;

        activate(tab.getAttribute("rel"));
      };

      tab.addEventListener("click", handler);

      cleanups.push(() =>
        tab.removeEventListener("click", handler)
      );
    });

    // Mobile accordion clicks
    drawers.forEach((drawer) => {
      const handler = () => {
        if (!isMobile.matches) return;

        activate(drawer.getAttribute("rel"), true, true);
      };

      drawer.addEventListener("click", handler);

      cleanups.push(() =>
        drawer.removeEventListener("click", handler)
      );
    });

    // Last tab class
    const lastTab = tabs[tabs.length - 1];

    if (lastTab) {
      lastTab.classList.add("tab_last");

      cleanups.push(() =>
        lastTab.classList.remove("tab_last")
      );
    }

    // Responsive behavior
    const handleResize = () => {
      initialize();
    };

    isMobile.addEventListener("change", handleResize);

    cleanups.push(() =>
      isMobile.removeEventListener("change", handleResize)
    );

    cleanups.push(() => currentAnimation?.cancel());
  });

  return () => cleanups.forEach((fn) => fn());
}
