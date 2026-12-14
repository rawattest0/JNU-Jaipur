export function InitSchoolReadMore(root: HTMLElement): () => void {
  const buttons = root.querySelectorAll<HTMLElement>(".read-btn");
  const cleanups: (() => void)[] = [];

  buttons.forEach((btn) => {
    const block = btn.closest<HTMLElement>(".read-block") ?? btn.parentElement;
    const moreTexts = Array.from(
      block?.querySelectorAll<HTMLElement>(".more-text") ?? [],
    );
    const MORE = btn.dataset.more ?? "+";
    const LESS = btn.dataset.less ?? "-";
    const hideContent = btn.classList.contains("read-btn--label");
    const sourceSection = btn.closest<HTMLElement>("section");
    const targetSections: HTMLElement[] = [];

    if (hideContent) {
      const targetSelector =
        btn.dataset.target ??
        ".health_vision, .health_btom.hero_bg_pattern, .about_soet";
      let sibling = sourceSection?.nextElementSibling ?? null;

      targetSelector.split(",").forEach((selector) => {
        while (sibling && !sibling.matches(selector.trim())) {
          sibling = sibling.nextElementSibling;
        }
        if (sibling instanceof HTMLElement) {
          targetSections.push(sibling);
          sibling = sibling.nextElementSibling;
        }
      });
    }

    let contentTargets = moreTexts;
    if (!contentTargets.length && hideContent) {
      const own = block?.querySelectorAll<HTMLElement>("blockquote");
      const fallback = sourceSection?.querySelectorAll<HTMLElement>(
        ".read-block blockquote",
      );
      contentTargets = Array.from((own?.length ? own : fallback) ?? []);
    }

    const targets = [...new Set([...contentTargets, ...targetSections])];
    if (!targets.length) return;

    const buttonContainer = btn.closest<HTMLElement>(".load_more_btn") ?? btn;
    const initialHidden = targets.map((target) => target.hidden);
    const initialActive = moreTexts.map((el) => el.classList.contains("active"));
    const initialContainerHidden = buttonContainer.classList.contains("d-none");
    const initialText = btn.textContent;

    // Create the "Read Less" button at the bottom of the last section
    let lessWrap: HTMLDivElement | null = null;
    let lessBtn: HTMLAnchorElement | null = null;

    if (hideContent) {
      const lastSection =
        targetSections[targetSections.length - 1] ?? sourceSection;
      const parent =
        lastSection?.querySelector<HTMLElement>(".container") ?? lastSection;

      if (parent) {
        lessWrap = document.createElement("div");
        lessWrap.className = "load_more_btn";

        lessBtn = document.createElement("a");
        lessBtn.href = "#";
        lessBtn.className = `${btn.className} read_less`;
        lessWrap.classList.add("read_less_wrap");
        lessBtn.setAttribute("role", "button");
        lessBtn.textContent = btn.dataset.less ?? "Read Less";

        const icon = btn.querySelector("span");
        if (icon) lessBtn.append(" ", icon.cloneNode(true));

        lessWrap.appendChild(lessBtn);
        parent.appendChild(lessWrap);
      }
    }

    let isOpen = false;

    const setOpen = (open: boolean) => {
      isOpen = open;
      targets.forEach((target) => {
        target.hidden = !open;
      });
      moreTexts.forEach((el) => el.classList.toggle("active", open));
      btn.setAttribute("aria-expanded", String(open));

      if (hideContent) {
        buttonContainer.classList.toggle("d-none", open);
        if (lessWrap) lessWrap.hidden = !open;
      } else {
        btn.classList.toggle("active", open);
        btn.textContent = open ? LESS : MORE;
      }
    };

    if (hideContent) {
      setOpen(false);
    } else {
      isOpen = initialActive[0] ?? false;
      btn.textContent = MORE;
    }

    const onMore = (e: Event) => {
      e.preventDefault();
      setOpen(hideContent ? true : !isOpen);
    };

    const onLess = (e: Event) => {
      e.preventDefault();
      setOpen(false);
      sourceSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    btn.addEventListener("click", onMore);
    lessBtn?.addEventListener("click", onLess);

    cleanups.push(() => {
      btn.removeEventListener("click", onMore);
      lessBtn?.removeEventListener("click", onLess);
      lessWrap?.remove();
      targets.forEach((target, i) => {
        target.hidden = initialHidden[i];
      });
      moreTexts.forEach((el, i) => {
        el.classList.toggle("active", initialActive[i]);
      });
      buttonContainer.classList.toggle("d-none", initialContainerHidden);
      btn.classList.remove("active");
      if (!hideContent) btn.textContent = initialText;
    });
  });

  return () => cleanups.forEach((fn) => fn());
}