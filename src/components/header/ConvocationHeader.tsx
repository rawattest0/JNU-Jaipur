import Link from "next/link";
import { BASE_URL } from "@/config/config";
import Image from "next/image";
import MobileTabs from "./mobilemenu/MobileTabs";
import "./header.css";
import HeaderScroll from "./HeaderScroll";

export interface ChildItemInterface {
  title: string;
  slug: string;
  overwrite_url: string;
  target_blank: string;
  display_order?: number;
  children?: ChildItemInterface[];
}

export interface HeaderMenuItem {
  title: string;
  slug: string;
  overwrite_url: string;
  target_blank: string;
  display_order?: number;
  children?: ChildItemInterface[];
}

export interface HamburgerMenuItem {
  title: string;
  slug: string;
  overwrite_url: string | null;
  children?: HamburgerMenuItem[] | [];
  target_blank: number;
}

const HeaderLogo = () => {
  return (
    <Link href={BASE_URL ?? "/"} className="site_navbar">
      <Image
        src="/images/logo.webp"
        width={344}
        height={63}
        className="img-fluid main_logo"
        alt="JNU"
        loading="eager"
        fetchPriority="high"
      />
      <Image
        src="/images/naacgrade-a-logo.webp"
        width={188}
        height={61}
        className="img-fluid main_logo"
        alt="JNU"
        loading="eager"
        fetchPriority="high"
      />

      <Image
        src="/images/logo_white.webp"
        width={596}
        height={68}
        className="img-fluid logo_white d-none"
        alt="JNU"
        loading="eager"
        fetchPriority="high"
      />
    </Link>
  );
};

export default async function ConvocationHeader() {
  return (
    <>
      <HeaderScroll customClass="convocation_header">
        <div className="container-fluid">
          <HeaderLogo />

          <div className="header_right">
            <div className="right_header_btm">
              <ul className="site_nav">
                <li>
                  <Link href={`/convocation/about-us`}>About Us</Link>
                </li>
                <li>
                  <Link href={`/convocation/events`}>Events</Link>
                </li>
                <li>
                  <Link href={`/convocation/gallery`}>Gallery</Link>
                </li>
                <li>
                  <Link href={`/convocation/contact-us`}>Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </HeaderScroll>
      <MobileTabs />
    </>
  );
}
