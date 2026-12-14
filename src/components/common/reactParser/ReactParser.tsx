
import parse, { attributesToProps, domToReact, HTMLReactParserOptions, Element } from 'html-react-parser'
// import DOMPurify from 'isomorphic-dompurify'
import Image from 'next/image';
import CmsEnhancer from '../CmsEnhancer';
import ProgramsOffered from '@/components/parser/programs-offered/ProgramsOffered';
import ContactInfo from '@/components/parser/contact-us/ContactInfo';
import RelatedNews from '@/components/parser/RelatedNews';
import SchoolPlacements from '@/components/parser/schoolPlacement/SchoolPlacements';
import SchoolResearch from '@/components/parser/schoolResearch/SchoolResearch';
import SchoolAlumni from '@/components/parser/schoolAlumni/SchoolAlumni';
import SchoolNews from '@/components/parser/happenings/SchoolNews';
import SocialIconsGrid from '@/components/homepage/social/SocialIconsGrid';
import SocialGrids from '@/components/parser/SocialGrids';
import SchoolFaqTabs from '@/components/parser/SchoolFaqTabs';
import SchoolFilter from '@/components/parser/schoolFilter/SchoolFilter';
import SchoolDepartments from '@/components/parser/SchoolDepartments';
import DepartmentProgramsOffered from '@/components/parser/department/DepartmentProgramsOffered';
import DepartmentFaculty from '@/components/parser/department/DepartmentFaculty';
import DepartmentFacilities from '@/components/parser/department/DepartmentFacilities';
import LoadMoreEnhancer from '@/components/parser/LoadMoreEnhancer';
import AmbedkarEvents from '@/components/parser/ambedkar-events/AmbedkarEvents';
import SchoolTestimonial from '@/components/parser/schoolTestimonial/SchoolTestimonial';
import CampusTourForm from '@/components/parser/campusTourForm/CampusTourForm';
import AlumniRegistrationForm from '@/components/parser/alumniRegistrationForm/AlumniRegistrationForm';
import SchoolHappening from '@/components/parser/schoolHappening/SchoolHappening';
import PlacementRegistrationForm from '@/components/parser/placementRegistrationForm/PlacementRegistrationForm';
import RecruiterRegistrationForm from '@/components/parser/recruiterRegistration/RecruiterRegistration';
import ApplyNowForm from '@/components/parser/applyNowForm/ApplyNowForm';
import UserRegistration from '@/components/parser/register/UserRegistration';
import RecaptchaProvider from '@/components/recaptcha/RecaptchaProvider';
import SchoolPrograms from '@/components/parser/schoolPrograms/SchoolPrograms';
import DepartmentEnquiryForm from '@/components/parser/departmentForm/DepartmentEnquiryForm';
import HomeEvents from '@/components/convocation/home/Events/HomeEvents';
import ConvocationEventsSection from '@/components/convocation/home/ConvocationEventsSection';
import ConvocationGallerySection from '@/components/convocation/home/ConvocationGallerySection';
import ConvocationContactForm from '@/components/parser/convocationContactForm/ConvocationContactForm';
// import EnquiryForm from '@/components/parser/enquiryForm/EnquiryForm';

interface ProgramsSearchParams {
    search?: string;
    level?: string;
    duration?: string;
    specialization?: string;
    type?: string;
    school?: string;
    degree?: string;
    page?:string;
}

interface ContentRendererProps {
    html: string;
    searchParams?: ProgramsSearchParams;
    data?: any;
    params?: any;
    schoolId?: number;
}

function hashString(str: string): string {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 33) ^ str.charCodeAt(i);
    }
    return (hash >>> 0).toString(36);
}

function normalizeHref(raw: string): string {
    const href = raw.trim();

    // already absolute / special / internal anchors
    if (/^(https?:|mailto:|tel:|\/|#)/i.test(href)) return href;

    // bare email -> mailto
    if (/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(href)) return `mailto:${href}`;

    // external link without protocol (www.xxx.com / linkedin.com/in/xxx)
    if (/^www\./i.test(href) || /linkedin\.com/i.test(href)) return `https://${href}`;

    return href;
}

export default function ReactParser({ html, searchParams, data, params, schoolId }: ContentRendererProps ) {
    // const sanitizedHtml = DOMPurify.sanitize(html);
    const sanitizedHtml = html;
    const containerId = `cms-block-${hashString(sanitizedHtml)}`;

    const options: HTMLReactParserOptions = {
        replace(domNode) {
            if (domNode instanceof Element && domNode.attribs) {

                const emptyTags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'blockquote'];

                if (emptyTags.includes(domNode.name)) {
                    const hasText = domNode.children.some(
                      (child) => child.type === 'text' && (child as any).data?.trim() !== ''
                    );
                    const hasElement = domNode.children.some(
                      (child) => child.type === 'tag'
                    );

                    const isPlaceholderOnly = domNode.children.every((child) => {
                        if (child.type === 'text') {
                          const text = (child as any).data?.trim() ?? '';
                          return text === '' || text.startsWith('{');
                        }
                        return false; // any tag child means it's not placeholder-only
                    });

                    if ((!hasText && !hasElement) || isPlaceholderOnly) {
                        return <></>;
                    }
                }

                if (domNode.name === 'a') {
    const rawHref = (domNode.attribs?.href || '').trim();

    const isInvalid = !rawHref || rawHref.startsWith("{") || rawHref.startsWith("javascript:");
    if (isInvalid) return <></>;

    const finalHref = normalizeHref(rawHref);
    const isExternal = /^https?:/i.test(finalHref);

    const { href: _href, ...restProps } = attributesToProps(domNode.attribs) as any;

    return (
        <a
            {...restProps}
            href={finalHref}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
            {domToReact(domNode.children as any, options)}
        </a>
    );
}

                if (domNode.name === 'li') {
                    const hasContent = domNode.children.some((child) => {
                        if (child instanceof Element) return true;
                        if (child.type === 'text') {
                            return child.data.trim().length > 0;
                        }
                        return false;
                    });

                    if (!hasContent) return <></>;

                }

                if (domNode.name === 'img') {
                    const props = attributesToProps(domNode.attribs) as any;
                    const resolvedSrc = (() => {
                        const s = props.src || '';
                        if (!s) return '';
                        if (
                            s.startsWith("http") ||
                            s.startsWith("/") ||
                            s.startsWith("data:")
                        ) return s;
                        return "/" + s;
                    })();

                    if (!resolvedSrc) return <></>;

                    const parsedWidth =
                        props.width && !isNaN(parseInt(props.width as string, 10))
                            ? parseInt(props.width as string, 10)
                            : undefined;
                    const parsedHeight =
                        props.height && !isNaN(parseInt(props.height as string, 10))
                            ? parseInt(props.height as string, 10)
                            : undefined;

                    if (!parsedWidth || !parsedHeight) {
                        const { src: _src, width: _w, height: _h, ...rest } = props;
                        return (
                            <img
                                {...rest}
                                src={resolvedSrc}
                                alt={props.alt || ""}
                                // loading="lazy"
                                // decoding="async"
                                style={{ ...(props.style || {}) }}
                            />
                        );
                    }

                    return (
                        <Image
                            {...props}
                            src={resolvedSrc}
                            alt={props.alt || ""}
                            width={parsedWidth}
                            height={parsedHeight}
                            style={{ ...(props.style || {}) }}
                        />
                    );
                }

                if (domNode.attribs.id === "programOffered") return <ProgramsOffered searchParams={searchParams ?? {}} />;
                if (domNode.attribs.id === "contact_info") return <ContactInfo  />;
                if (domNode.attribs.id === "sidebar_related_news") return <RelatedNews  />;
                if (domNode.attribs.id === "school_placements") return <SchoolPlacements  />;
                if (domNode.attribs.id === "school_research") return <SchoolResearch  />;
                if (domNode.attribs.id === "school_home_alumni") return <SchoolAlumni  />;
                if (domNode.attribs.id === "happenings_grid") return <SchoolNews  />;
                if (domNode.attribs.id === "school_social_links") return <SocialIconsGrid  />;
                if (domNode.attribs.id === "school_social_grids") return <SocialGrids  />;
                if (domNode.attribs.id === "school_faq_tabs") return <SchoolFaqTabs  />;
                if (domNode.attribs.id === "school_dropdown") return <SchoolFilter currentSlug={searchParams?.school} />;
                if (domNode.attribs.id === "school_departments") return <SchoolDepartments  />;
                if (domNode.attribs.id === "school_programs") return <SchoolPrograms schoolId={schoolId} params={params} />;
                if (domNode.attribs.id === "department_programs_offered") return <DepartmentProgramsOffered  />;
                if (domNode.attribs.id === "department_faculties") return <DepartmentFaculty  />;
                if (domNode.attribs.id === "department_facilities") return <DepartmentFacilities  />;
                if (domNode.attribs.id === "ambedkar_events") return <AmbedkarEvents data={data}  />;
                if (domNode.attribs.id === "school_testimonial") return <SchoolTestimonial params={params} data={data}  />;
                if (domNode.attribs.id === "campusTourForm") return <CampusTourForm  />;
                if (domNode.attribs.id === "alumni_registration_form") return <AlumniRegistrationForm  />;
                if (domNode.attribs.id === "school_happenings") return <SchoolHappening data={data} params={params}  />;
                if (domNode.attribs.id === "department_happenings") return <SchoolHappening data={data} params={params}  />;
                if (domNode.attribs.id === "placment_registration_form") return <PlacementRegistrationForm  />;
                if (domNode.attribs.id === "recruiter_registration_form") return <RecruiterRegistrationForm  />;
                if (domNode.attribs.id === "apply_now_form") return <ApplyNowForm  />;
                if (domNode.attribs.id === "user_register") return <UserRegistration  />;
                if (domNode.attribs.id === "department_enquiry_form") return <DepartmentEnquiryForm />;
                if (domNode.attribs.id === "convocation_events") return <ConvocationEventsSection data={data?.data?.modular?.['news-events']} />;
                if (domNode.attribs.id === "convocation_gallery") return <ConvocationGallerySection data={data?.data?.modular?.gallery} />;
                if (domNode.attribs.id === "convocation_contact_form") return <ConvocationContactForm/>;
                
            }
        }
    }

    return (
        <div id={containerId}>
            {parse(sanitizedHtml, options)}
            <CmsEnhancer containerId={containerId} />
            <LoadMoreEnhancer containerId={containerId} />
        </div>
    )
}