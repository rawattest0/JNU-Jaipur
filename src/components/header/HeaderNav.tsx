"use client";

import Link from "next/link";
import Hamburger from "./hamburger/Hamburger";
import type { HamburgerMenuItem, HeaderMenuItem } from "./Header";
import HeaderMainNav from "./nav/HeaderMainNav";
import { useIsDesktop } from "@/lib/useMediaQuery";

const disclosureLinks = [
  { title: "NCTE Mandatory Disclosure", url: "/mandatory-disclosures" },
  { title: "Public Self Disclosure", url: "/disclosure" },
  { title: "Information Under Clause B.1.11", url: "/information-under-clause" },
];

export default function HeaderNav({
  headerData,
  sidebarData,
  parentSlug,
  schoolId,
  parentPath,
  mobileSchoolMenu = false,
}: {
  headerData: HeaderMenuItem[];
  sidebarData: HamburgerMenuItem[];
  parentSlug?: string;
  schoolId?: number;
  parentPath?: string;
  mobileSchoolMenu?: boolean;
}) {
  const isDesktop = useIsDesktop();

  return (
    <>
      <div className="header_right">
        {parentSlug!='school' && isDesktop && (
          <div className="header_right_top">
            <ul>
              {disclosureLinks.map((item) => (
                <li key={item.url}>
                  <Link href={item.url}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="right_header_btm">
          {isDesktop && (
            <HeaderMainNav headerData={headerData} parentSlug={parentSlug} schoolId={schoolId} />
          )}
          <Hamburger
            data={sidebarData}
            mainMenuData={headerData}
            parentSlug={parentSlug}
            schoolId={schoolId}
            schoolMenu={mobileSchoolMenu}
            mobileFooterLinks={
              !parentSlug && !mobileSchoolMenu ? disclosureLinks : []
            }
          />
        </div>
      </div>
    </>
  );
}
