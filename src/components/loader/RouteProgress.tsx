"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import './routeProgress.css'

export default function RouteProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement;

      const link = target.closest("a");

      if (!link) return;

      const href = link.getAttribute("href");

      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        link.target.toLowerCase() === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const currentPath = window.location.pathname;
      const destination = new URL(href, window.location.href);

      if (
        href === currentPath ||
        (destination.origin === window.location.origin &&
          destination.pathname === currentPath &&
          destination.hash)
      ) {
        return;
      }

      setLoading(true);
    };

    const handlePopState = () => setLoading(false);

    document.addEventListener("click", handleClick);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Route finished
  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className="route-progress">
      <div className="route-progress-bar" />
    </div>
  );
}