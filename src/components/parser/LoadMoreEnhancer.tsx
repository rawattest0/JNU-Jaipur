"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

interface LoadMoreEnhancerProps {
    containerId: string;
}

export default function LoadMoreEnhancer({
    containerId,
}: LoadMoreEnhancerProps): null {
    const pathname = usePathname();

    useEffect(() => {
        const root = document.getElementById(containerId);

        if (!root) return;

        const cleanups: Array<() => void> = [];

        // Support multiple sections with different existing classes
        const containers = root.querySelectorAll<HTMLElement>(
            "[data-load-more]"
        );

        containers.forEach((container) => {
            const items = Array.from(
                container.querySelectorAll<HTMLElement>("[data-load-item]")
            );

            const visibleCount =
                Number.parseInt(container.dataset.visible ?? "6", 10) || 6;

            // Button wrapper must immediately follow the container
            const buttonWrapper =
                container.nextElementSibling as HTMLElement | null;

            const button =
                buttonWrapper?.querySelector<HTMLAnchorElement>(
                    "[data-load-trigger]"
                );

            if (!button || !buttonWrapper) return;

            // Change only the text, so the arrow icon stays
            const label = Array.from(button.childNodes).find(
                (node) =>
                    node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
            );
            const moreText = label?.textContent ?? "";
            const lessText = button.dataset.less ?? "Read Less";

            let isOpen = false;

            const setOpen = (open: boolean): void => {
                isOpen = open;

                items.forEach((item, index) => {
                    item.hidden = !open && index >= visibleCount;
                });

                if (label) label.textContent = open ? lessText : moreText;

                button.classList.toggle("read_less", open);
                button.setAttribute("aria-expanded", String(open));
            };

            setOpen(false);
            buttonWrapper.hidden = items.length <= visibleCount;

            const handleClick = (event: MouseEvent): void => {
                event.preventDefault();
                setOpen(!isOpen);

                // After closing, keep the section in view
                if (!isOpen) {
                    container.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest",
                    });
                }
            };

            button.addEventListener("click", handleClick);

            cleanups.push(() => {
                button.removeEventListener("click", handleClick);
                setOpen(false);
            });
        });

        return () => {
            cleanups.forEach((cleanup) => cleanup());
        };
    }, [containerId, pathname]);

    return null;
}