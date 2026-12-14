"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import { BASE_URL } from "@/config/config";
import apiFetch from "@/lib/api";
import type { HamburgerMenuItem, HeaderMenuItem } from "../Header";
import "./mobilemenu.css";

interface MobileMenuProps {
  isMobilemenu: boolean;
  setMobilemenu: Dispatch<SetStateAction<boolean>>;
  mainMenuData: HeaderMenuItem[];
  sidebarData: HamburgerMenuItem[];
  parentSlug?: string;
  schoolId?: number;
  schoolMenu: boolean;
  mobileFooterLinks: LinkItem[];
}

type TabKey = "courses" | "admissions" | "contact";

interface LinkItem {
  title: string;
  url: string;
  newTab?: boolean;
}

interface NavItem extends LinkItem {
  children: LinkItem[];
}

interface ApiMenuItem {
  title: string;
  slug: string;
  overwrite_url: string | null;
  target_blank: number | string;
  children?: ApiMenuItem[];
}

const isAdmissionMenuItem = (item: { title: string; slug: string }) =>
  `${item.title} ${item.slug}`.toLowerCase().includes("admission");

const linkProps = (item: LinkItem) =>
  item.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

const buildApiUrl = (item: ApiMenuItem) => {
  const path = item.overwrite_url || item.slug;
  return /^https?:\/\//.test(path) ? path : `/${path}`;
};

const buildUrl = (
  item: { slug: string; overwrite_url: string | null },
  parentSlug = ""
) => {
  if (item.overwrite_url) {
    return /^https?:\/\//.test(item.overwrite_url) ||
      item.overwrite_url.startsWith("/")
      ? item.overwrite_url
      : `${BASE_URL ?? "/"}${item.overwrite_url}`;
  }

  return `${BASE_URL ?? "/"}${parentSlug ? `${parentSlug}/` : ""}${item.slug}`;
};

const buildSidebarUrl = (
  item: { slug: string; overwrite_url: string | null },
  parentSlug: string
) => {
  const path = item.overwrite_url || item.slug;
  if (/^https?:\/\//.test(path) || path.startsWith("/")) return path;
  return `${BASE_URL ?? "/"}${parentSlug ? `${parentSlug}/` : ""}${path}`;
};

const MobileMenu = ({
  isMobilemenu,
  setMobilemenu,
  mainMenuData,
  sidebarData,
  parentSlug = "",
  schoolId,
  schoolMenu,
  mobileFooterLinks,
}: MobileMenuProps) => {
  // null = main navigation is shown
  const [activeTab, setActiveTab] = useState<TabKey | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [fetchedMainMenus, setFetchedMainMenus] = useState<NavItem[] | null>(
    null
  );
  const [loading, setLoading] = useState(!schoolMenu);
  const [error, setError] = useState(false);

  const schoolMainMenus: NavItem[] = mainMenuData
    .filter((item) => !isAdmissionMenuItem(item))
    .map((item) => {
      const url = buildUrl(item, parentSlug);
      return {
        title: item.title,
        url:
          item.slug.toLowerCase().includes("program") && schoolId !== undefined
            ? `${url}?school=${schoolId}`
            : url,
        newTab: Number(item.target_blank) === 1,
        children: (item.children ?? [])
          .filter((child) => !isAdmissionMenuItem(child))
          .map((child) => ({
            title: child.title,
            url: buildUrl(child),
            newTab: Number(child.target_blank) === 1,
          })),
      };
    });
  const sidebarMenus: NavItem[] = sidebarData.map((item) => ({
    title: item.title,
    url: buildSidebarUrl(item, parentSlug),
    newTab: Number(item.target_blank) === 1,
    children: (item.children ?? []).map((child) => ({
      title: child.title,
      url: buildSidebarUrl(child, parentSlug),
      newTab: Number(child.target_blank) === 1,
    })),
  }));
  const sidebarGroupMenus = sidebarMenus.filter(
    (item) => item.children.length > 0
  );
  const sidebarLinkMenus = sidebarMenus.filter(
    (item) => item.children.length === 0
  );
  const mainMenus = schoolMenu ? schoolMainMenus : fetchedMainMenus ?? [];

  useEffect(() => {
    if (
      schoolMenu ||
      !isMobilemenu ||
      fetchedMainMenus !== null
    ) {
      return;
    }

    const controller = new AbortController();

    apiFetch("header", { signal: controller.signal })
      .then(({ data: headerResponse }) => {
        const header: ApiMenuItem[] = headerResponse?.header ?? [];

        setFetchedMainMenus(
          header
            .filter((item) => !isAdmissionMenuItem(item))
            .map((item) => ({
              title: item.title,
              url: buildApiUrl(item),
              newTab: Number(item.target_blank) === 1,
              children: (item.children ?? [])
                .filter((child) => !isAdmissionMenuItem(child))
                .map((child) => ({
                  title: child.title,
                  url: buildApiUrl(child),
                  newTab: Number(child.target_blank) === 1,
                })),
            }))
        );
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [schoolMenu, isMobilemenu, fetchedMainMenus]);

  // which main menu's children are expanded
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const closeMenu = useCallback(() => {
    setMobilemenu(false);
  }, [setMobilemenu]);

  const handleRetry = () => {
    setFetchedMainMenus(null);
    setLoading(true);
    setError(false);
  };

  useEffect(() => {
    if (!isMobilemenu) {
      setActiveTab(null);
      setOpenMenu(null);
    }
  }, [isMobilemenu]);

  // Close on Escape
  useEffect(() => {
    if (!isMobilemenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobilemenu, closeMenu]);

  // Lock body scroll while open (restores the previous value on cleanup)
  useEffect(() => {
    if (!isMobilemenu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobilemenu]);

  // Make the hidden menu unfocusable / unreachable by screen readers.
  // (aria-hidden alone still lets keyboard users tab into it.)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (isMobilemenu) el.removeAttribute("inert");
    else el.setAttribute("inert", "");
  }, [isMobilemenu]);

  return (
    <div
      ref={rootRef}
      className={`mobile_menu ${isMobilemenu ? "active" : ""}`}
      aria-hidden={!isMobilemenu}
    >
      {activeTab === null && (
        <div className="mobile_menu_header">
          <button
            type="button"
            onClick={closeMenu}
            className="close_menu"
            aria-label="Close menu"
          >
            <img src="/images/mobile_menu_close.svg" alt="" />
          </button>
        </div>
      )}

      <div
        className={`mobile_menu_content ${isMobilemenu ? "active" : ""} ${
          activeTab ? `${activeTab}_active` : ""
        }`}
      >
        {/* Main Navigation */}
        {activeTab === null && (
          <div
            className={`mobile_main_navigation ${
              schoolMenu
                ? "school_mobile_navigation"
                : "main_mobile_navigation"
            }`}
          >
            {loading && !schoolMenu && (
              <p className="mobile_menu_status">Loading...</p>
            )}
            {error && !schoolMenu && (
              <p className="mobile_menu_status">
                Something went wrong.{" "}
                <button type="button" onClick={handleRetry}>
                  Retry
                </button>
              </p>
            )}
            {!loading && !error && (
              <>
            <ul className="mobile_main_links">
              {mainMenus.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = openMenu === item.url;
                const toggleMenu = () =>
                  setOpenMenu((prev) => (prev === item.url ? null : item.url));

                return (
                  <li
                    key={item.url}
                    className={
                      hasChildren
                        ? `has_children ${isOpen ? "open" : ""}`
                        : undefined
                    }
                  >
                    <div
                      className="mobil_main_li"
                      onClick={!schoolMenu ? toggleMenu : undefined}
                      aria-expanded={!schoolMenu ? isOpen : undefined}
                    >
                      {!schoolMenu || hasChildren ? (
                        <button
                          type="button"
                          aria-expanded={schoolMenu ? isOpen : undefined}
                        >
                          {item.title}
                        </button>
                      ) : (
                        <Link
                          href={item.url}
                          onClick={closeMenu}
                          {...linkProps(item)}
                        >
                          {item.title}
                        </Link>
                      )}

                      {hasChildren && (
                        <button
                          type="button"
                          className="submenu_toggle"
                          aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.title}`}
                          aria-expanded={schoolMenu ? isOpen : undefined}
                        >
                          <span className="arrow" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    {hasChildren && isOpen && (
                      <ul className="mobile_submenu">
                        {item.children.map((child) => (
                          <li key={child.url}>
                            <Link
                              href={child.url}
                              onClick={closeMenu}
                              {...linkProps(child)}
                            >
                              {child.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              {sidebarGroupMenus.map((item) => {
                const isOpen = openMenu === `sidebar:${item.url}`;
                const toggleMenu = () =>
                  setOpenMenu((prev) =>
                    prev === `sidebar:${item.url}` ? null : `sidebar:${item.url}`
                  );

                return (
                  <li
                    key={`sidebar:${item.url}`}
                    className={`has_children ${isOpen ? "open" : ""}`}
                  >
                    <div className="mobil_main_li">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={toggleMenu}
                      >
                        {item.title}
                      </button>
                      <button
                        type="button"
                        className="submenu_toggle"
                        aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.title}`}
                        aria-expanded={isOpen}
                        onClick={toggleMenu}
                      >
                        <span className="arrow" aria-hidden="true" />
                      </button>
                    </div>
                    {isOpen && (
                      <ul className="mobile_submenu">
                        {item.children.map((child) => (
                          <li key={child.url}>
                            <Link
                              href={child.url}
                              onClick={closeMenu}
                              {...linkProps(child)}
                            >
                              {child.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <ul className="mobile_other_links">
              {sidebarLinkMenus.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    onClick={closeMenu}
                    {...linkProps(item)}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              {mobileFooterLinks.map((item) => (
                <li key={item.url}>
                  <Link href={item.url} onClick={closeMenu}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileMenu;