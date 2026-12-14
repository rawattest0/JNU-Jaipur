"use client";

import { APPLY_NOW, BASE_URL } from "@/config/config";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HamburgerMenuItem, HeaderMenuItem } from "../Header";
import MobileMenu from "../mobilemenu/mobilemenu";
import { useIsDesktop, useIsMobile } from "@/lib/useMediaQuery";

const isAdmissionMenuItem = (item: HamburgerMenuItem) =>
  `${item.title} ${item.slug}`.toLowerCase().includes("admission");

const withoutAdmissionMenuItems = (
  items: HamburgerMenuItem[]
): HamburgerMenuItem[] =>
  items
    .filter((item) => !isAdmissionMenuItem(item))
    .map((item) => ({
      ...item,
      children: withoutAdmissionMenuItems(item.children ?? []),
    }));

export default function Hamburger({
  data,
  mainMenuData,
  parentSlug = "",
  schoolId,
  schoolMenu,
  mobileFooterLinks = [],
}: {
  data: HamburgerMenuItem[];
  mainMenuData: HeaderMenuItem[];
  parentSlug?: string;
  schoolId?: number;
  schoolMenu: boolean;
  mobileFooterLinks?: { title: string; url: string }[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobilemenu, setMobilemenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);
  const sidebarMenus = withoutAdmissionMenuItems(data);

  const topMenus = sidebarMenus.filter(
    (item) => item.children && item.children.length > 0,
  );
  const bottomMenus = sidebarMenus.filter(
    (item) => item.children && item.children.length === 0,
  );

  const isDesktop = useIsDesktop();
  const isMobile = useIsMobile();

  useEffect(() => {
    document.body.classList.toggle("hamburger-overlay", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.classList.remove("hamburger-overlay");
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="nav_right">
        {/* Search Button */}
        {isDesktop && (
          <>
            <button
              className="search_btn"
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <img
                src="/images/icons/search-icon.svg"
                alt="search"
                className="img-fluid"
              />
            </button>

            <button className="phone_icon" type="button" aria-label="Phone">
              <a href="tel:0141 3127028">
                <img
                  src="/images/icons/phone-icon.svg"
                  alt="phone"
                  className="img-fluid"
                />
              </a>
            </button>

            <button
              className="hamb_btn"
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Open menu"
            >
              <img
                src="/images/icons/hemburgure-icon.svg"
                alt="hamburger"
                className="img-fluid"
              />
            </button>
          </>
        )}

        {isMobile && (
          <>
            <button
              className="mobile_sidemenu"
              type="button"
              onClick={() => setMobilemenu((prev) => !prev)}
              aria-label="Open menu"
            >
              <img
                src="/images/icons/hemburgure-icon.svg"
                alt="hamburger"
                className="img-fluid"
              />
            </button>
            <MobileMenu
              isMobilemenu={isMobilemenu}
              setMobilemenu={setMobilemenu}
              mainMenuData={mainMenuData}
              sidebarData={sidebarMenus}
              parentSlug={parentSlug}
              schoolId={schoolId}
              schoolMenu={schoolMenu}
              mobileFooterLinks={mobileFooterLinks}
            />
          </>
        )}
      </div>

      {/* Search Popup */}
      {isDesktop && (
        <div className={`search_popup ${searchOpen ? "is-open" : ""}`}>
          <div className="search_popup_inner">
            <button
              type="button"
              className="search_close"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              <span></span>
              <span></span>
            </button>

            <form className="search_form">
              <input
                type="text"
                placeholder="Search here..."
                autoFocus={searchOpen}
              />

              <button
                type="submit"
                className="search_submit"
                aria-label="Search"
              >
                <img
                  src="/images/icons/search-icon.svg"
                  alt="Search"
                  className="img-fluid"
                />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Hamburger Menu */}
      {isDesktop && (
        <div className={`hamburger_menu ${isOpen ? "is-open" : ""}`}>
          <div className="hamburger_menu_header">
            <div className="ham_menutop">
              {/* Close */}
              <div className="hambur_close" onClick={closeMenu}>
                <img
                  src="/images/icons/ham_close.svg"
                  alt="Close hamburger"
                  className="img-fluid"
                />
              </div>

              {/* Dynamic Menu */}
              {topMenus?.length > 0 && (
                <div className="hamp_topgrid">
                  {topMenus.map((item, idx) => (
                    <div key={idx} className="menu_col">
                      <div className="hamburger_item">
                        <h3>{item.title}</h3>

                        {item.children && item.children.length > 0 && (
                          <ul>
                            {item.children.map((childItem, childIdx) => (
                              <li key={childIdx}>
                                <Link
                                  href={`${childItem.target_blank ? childItem.overwrite_url : `${BASE_URL}${parentSlug ? parentSlug + "/" : ""}${childItem.overwrite_url || childItem.slug}`}`}
                                  target={
                                    childItem.target_blank ? "_blank" : "_self"
                                  }
                                  onClick={closeMenu}
                                >
                                  {childItem.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Menu */}
            {bottomMenus?.length > 0 && (
              <div className="hambur_btmsec">
                <ul className="hamber_btmmenu">
                  {bottomMenus.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={`${item.target_blank ? item.overwrite_url : `${BASE_URL}${parentSlug ? parentSlug + "/" : ""}${item.overwrite_url || item.slug}`}`}
                        target={item.target_blank ? "_blank" : "_self"}
                        onClick={closeMenu}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                  {parentSlug && (
                    <Link href={BASE_URL || "/"} className="goto_backbtm">
                      Go To University{" "}
                    </Link>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
