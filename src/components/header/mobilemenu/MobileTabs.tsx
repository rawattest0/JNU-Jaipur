"use client";

import { useIsMobile } from "@/lib/useMediaQuery";
import { useCallback, useEffect, useState } from "react";
import "./mobilemenu.css";
import Link from "next/link";
import apiFetch from "@/lib/api";
import { APPLY_NOW } from "@/config/config";

type TabKey = "courses" | "admissions" | "contact";

interface InfoItem {
  key: string;
  value: string;
  image: string | null;
}

interface LinkItem {
  title: string;
  url: string;
  newTab?: boolean;
  degreeId?: number;
}

interface ContactItem {
  type: "address" | "mobile" | "email";
  value: string;
  icon: string;
}

interface MenuSection {
  title: string;
  subTitle?: string;
  image?: string;
  items?: LinkItem[];
  contacts?: ContactItem[];
}

// ---- API types ----
interface Degree {
  id: number;
  name: string;
}

interface Program {
  id: number;
  name: string;
  slug: string;
}

interface School {
  id: number;
  name: string;
  image: string;
  slug: string;
}

interface HeaderChild {
  title: string;
  slug: string;
  overwrite_url: string | null;
  target_blank: number | string;
}

interface HeaderItem {
  title: string;
  slug: string;
  children?: HeaderChild[];
}

const tabLabels: { key: TabKey; label: string }[] = [
  { key: "courses", label: "Courses" },
  { key: "admissions", label: "Admissions" },
  { key: "contact", label: "Contact" },
];

// Only contact is static now (courses + admissions come from APIs)


const buildUrl = (c: HeaderChild) => {
  const path = c.overwrite_url || c.slug;
  return /^https?:\/\//.test(path) ? path : `/${path}`;
};

const getContactHref = (c: ContactItem) => {
  if (c.type === "mobile") return `tel:${c.value.replace(/\s/g, "")}`;
  if (c.type === "email") return `mailto:${c.value}`;
  return undefined;
};

export default function MobileTabs() {
  const [activeTab, setActiveTab] = useState<TabKey | null>(null);
  const isMobile = useIsMobile();

  // courses states
  const [degrees, setDegrees] = useState<Degree[] | null>(null);
  const [schools, setSchools] = useState<School[] | null>(null);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [coursesError, setCoursesError] = useState(false);
  const [selectedDegree, setSelectedDegree] = useState<Degree | null>(null);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [programsLoading, setProgramsLoading] = useState(false);
  const [programsError, setProgramsError] = useState(false);
  const [programsRetry, setProgramsRetry] = useState(0);

  // admissions states
  const [admissionLinks, setAdmissionLinks] = useState<LinkItem[] | null>(null);
  const [admissionsLoading, setAdmissionsLoading] = useState(false);
  const [admissionsError, setAdmissionsError] = useState(false);

  // contact states
  const [contactInfo, setContactInfo] = useState<InfoItem[] | null>(null);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState(false);

  const closeMenu = useCallback(() => {
    setActiveTab(null);
    setSelectedDegree(null);
  }, []);

  // Courses: fetch only when tab is opened, and only once
  useEffect(() => {
    if (activeTab !== "courses" || degrees || schools) return;

    const controller = new AbortController();

    Promise.all([
      apiFetch(`degree`, { signal: controller.signal }),
      apiFetch(`schools`, { signal: controller.signal }),
    ])
      .then(([{ data: d }, { data: s }]) => {
        setDegrees(d.data);
        setSchools(s.data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setCoursesError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setCoursesLoading(false);
      });

    return () => controller.abort();
  }, [activeTab, degrees, schools]);

  useEffect(() => {
    if (activeTab !== "courses" || !selectedDegree) return;

    const controller = new AbortController();

    apiFetch(`programs?degree=${selectedDegree.id}`, {
      signal: controller.signal,
    })
      .then(({ data, error }) => {
        if (error) {
          setProgramsError(true);
          return;
        }
        if (!Array.isArray(data?.data)) {
          setProgramsError(true);
          return;
        }
        setPrograms(data.data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setProgramsError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setProgramsLoading(false);
      });

    return () => controller.abort();
  }, [activeTab, selectedDegree, programsRetry]);

  // Admissions: fetch header api, find slug === "admission", use its children
  useEffect(() => {
    if (activeTab !== "admissions" || admissionLinks) return;

    const controller = new AbortController();

    apiFetch(`header`, { signal: controller.signal })
      .then(({ data }) => {
        const menu: HeaderItem[] = data?.header ?? [];
        const admission = menu.find((m) => m.slug === "admission");
        setAdmissionLinks(
          (admission?.children ?? []).map((c) => ({
            title: c.title,
            url: buildUrl(c),
            newTab: Number(c.target_blank) === 1,
          }))
        );
      })
      .catch((err) => {
        if (err.name !== "AbortError") setAdmissionsError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setAdmissionsLoading(false);
      });

    return () => controller.abort();
  }, [activeTab, admissionLinks]);

  // Contact: fetch info api only when contact tab is opened, and only once
  useEffect(() => {
    if (activeTab !== "contact" || contactInfo) return;

    const controller = new AbortController();

    apiFetch(`info`, { signal: controller.signal })
      .then(({ data, error }) => {
        if (error || !Array.isArray(data?.data)) {
          setContactError(true);
          return;
        }
        setContactInfo(data.data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setContactError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setContactLoading(false);
      });

    return () => controller.abort();
  }, [activeTab, contactInfo]);

  // Early return AFTER all hooks
  if (!isMobile) return null;

  const handleTabClick = (tab: TabKey) => {
    const nextTab = activeTab === tab ? null : tab;

    if (nextTab === "courses" && (!degrees || !schools)) {
      setCoursesLoading(true);
      setCoursesError(false);
    } else {
      setCoursesLoading(false);
    }

    if (nextTab === "admissions" && !admissionLinks) {
      setAdmissionsLoading(true);
      setAdmissionsError(false);
    } else {
      setAdmissionsLoading(false);
    }

    if (nextTab === "contact" && !contactInfo) {
      setContactLoading(true);
      setContactError(false);
    } else {
      setContactLoading(false);
    }

    setProgramsLoading(false);
    setProgramsError(false);
    setSelectedDegree(null);
    setActiveTab(nextTab);
  };

  const handleDegreeSelect = (degree: Degree) => {
    setPrograms([]);
    setProgramsLoading(true);
    setProgramsError(false);
    setSelectedDegree(degree);
  };

  const coursesSections: MenuSection[] = [
    {
      title: "PROGRAM OFFERED",
      items: (degrees ?? []).map((d) => ({
        title: d.name,
        url: "#",
        degreeId: d.id,
      })),
    },
    {
      title: "BROWSE BY SCHOOL",
      items: (schools ?? []).map((s) => ({
        title: s.name,
        url: `/school/${s.slug}`,
      })),
    },
  ];

  const admissionsSections: MenuSection[] = [
    {
      title: "ADMISSION OPEN 26",
      subTitle: "A World of Opportunities Awaits",
      items: admissionLinks ?? [],
    },
  ];

  const getInfo = (key: string) => contactInfo?.find((i) => i.key === key);

  const contactSections: MenuSection[] = [
    {
      title: "CONTACT US",
      image: getInfo("contact_image")?.image ?? undefined,
      contacts: (
        [
          { type: "address", key: "campus_address" },
          { type: "mobile", key: "phone" },
          { type: "email", key: "mail" },
        ] as const
      ).flatMap(({ type, key }) => {
        const item = getInfo(key);
        return item
          ? [{ type, value: item.value, icon: item.image ?? "" }]
          : [];
      }),
    },
  ];

  const sections: MenuSection[] =
    activeTab === null
      ? []
      : activeTab === "courses"
      ? coursesSections
      : activeTab === "admissions"
      ? admissionsSections
      : contactSections;

  const isLoading =
    (activeTab === "courses" && coursesLoading) ||
    (activeTab === "admissions" && admissionsLoading) || 
    (activeTab === "contact" && contactLoading);

  const hasError =
    (activeTab === "courses" && coursesError) ||
    (activeTab === "admissions" && admissionsError) || 
    (activeTab === "contact" && contactError);

  const handleRetry = () => {
    if (activeTab === "courses") {
      setDegrees(null);
      setSchools(null);
      setCoursesLoading(true);
      setCoursesError(false);
    }
    if (activeTab === "admissions") {
      setAdmissionLinks(null);
      setAdmissionsLoading(true);
      setAdmissionsError(false);
    }
    if (activeTab === "contact") {
      setContactInfo(null);
      setContactLoading(true);
      setContactError(false);
    } 
  };

  return (
    <>
      <div className="mobile_bottom_tabs">
        {tabLabels.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className={activeTab === key ? "active" : ""}
            onClick={() => handleTabClick(key)}
            aria-pressed={activeTab === key}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className={`mobile_menu_content ${
          activeTab ? `active ${activeTab} ${activeTab}_active` : ""
        }`}
      >
        {activeTab !== null && (
          <div className="mobile_tab_content">
            {isLoading && <p className="mobile_menu_status">Loading...</p>}

            {hasError && (
              <p className="mobile_menu_status">
                Something went wrong.{" "}
                <button type="button" onClick={handleRetry}>
                  Retry
                </button>
              </p>
            )}

            {!isLoading && !hasError && (
              <div
                className={`mobile_tab_panel ${
                  selectedDegree ? "mobile_tab_panel--hidden" : ""
                }`}
                inert={selectedDegree !== null}
              >
                {sections.map((section) => (
                  <div
                    className={`mobile_menu_section ${activeTab}-${section.title
                      .toLowerCase()
                      .split(" ")
                      .join("-")}`}
                    key={section.title}
                  >
                    <h4>{section.title}</h4>
                    {section.subTitle && <h3>{section.subTitle}</h3>}

                    {section.image && (
                      <figure>
                        <img src={section.image} alt="" />
                      </figure>
                    )}

                    {section.items && (
                      <ul>
                        {section.items.map((item) => (
                          <li key={item.title}>
                            {item.degreeId !== undefined ? (
                              <button
                                type="button"
                                className="mobile_degree_link"
                                onClick={() =>
                                  item.degreeId !== undefined &&
                                  handleDegreeSelect({
                                    id: item.degreeId,
                                    name: item.title,
                                  })
                                }
                              >
                                {item.title}
                              </button>
                            ) : (
                              <Link
                                href={item.url}
                                onClick={closeMenu}
                                {...(item.newTab && {
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                })}
                              >
                                {item.title}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.contacts && (
                      <ul className="mobile_contact_list">
                        {section.contacts.map((c) => {
                          const href = getContactHref(c);
                          return (
                            <li key={c.type}>
                              {c.icon && <img src={c.icon} alt="" />}
                              {href ? <a href={href}>{c.value}</a> : <span>{c.value}</span>}
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {activeTab === "admissions" && !isLoading && !hasError && (
                      <div className="mobile_admis_btns">
                        <Link  target="_blank" href="https://project-demo.in/jnu-jaipur/assets/img/page-file/1789449034_kUH22sINaFjEPVOylFM7.pdf" className="admi_brochure_btn">
                          <img src="../../images/icons/pdf-icon.svg" alt="pdf icon" />
                          Download Brochure
                        </Link>{" "}
                        <Link target="_blank" href={APPLY_NOW || '/apply-now'} className="admi_applynow">
                          Apply Now
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "courses" && (
              <div
                className={`mobile_program_panel ${
                  selectedDegree ? "mobile_program_panel--active" : ""
                }`}
                aria-hidden={!selectedDegree}
                inert={!selectedDegree}
              >
                <button
                  type="button"
                  className="mobile_program_back"
                  aria-label="Back to programs offered"
                  onClick={() => setSelectedDegree(null)}
                />
                <div className="mobile_program_panel_content">
                  <h4>{selectedDegree?.name} Program</h4>
                  {programsLoading && (
                    <p className="mobile_menu_status">Loading...</p>
                  )}
                  {programsError && (
                    <p className="mobile_menu_status">
                      Something went wrong.{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setProgramsLoading(true);
                          setProgramsError(false);
                          setProgramsRetry((retry) => retry + 1);
                        }}
                      >
                        Retry
                      </button>
                    </p>
                  )}
                  {!programsLoading && !programsError && (
                    programs.length > 0 ? (
                      <ul>
                        {programs.map((program) => (
                          <li key={program.id}>
                            <Link
                              href={`/programs/${program.slug}`}
                              onClick={closeMenu}
                            >
                              {program.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mobile_menu_status">
                        No programs available.
                      </p>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}