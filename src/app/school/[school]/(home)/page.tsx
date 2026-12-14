import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api"
import { getSlug } from "@/lib/getSlug";
import NotFound from '@/app/not-found';
import '@/components/homepage/placement/placement.css'
import '@/components/homepage/research/research.css'
import '@/components/homepage/alumni/alumni.css'
import '@/components/homepage/happenings/happenings.css'
import '@/components/homepage/faqs/faq.css'
import '../school.css'
import '@/styles/common/statsWrapper.css'
import SchoolNoData from "@/components/ui/SchoolNoData";

export default async function SchoolHomePage({params, searchParams}:{params:Promise<{school:string}>; searchParams:Promise<{search?:string; duration?:string; school?:string;}>}) {
    const {...resolvedSearchParams} = await searchParams;
    const {school} = await params;
    const {data, error} = await apiFetch(`school/${school}`);


    if(error || !data.status) {
        return <NotFound />
    }

    const cmsData = data?.data?.cms ?? {};
    const modularData = data?.data?.modular ?? {};
    const schoolId = data?.data?.id || null;

    const combineHTML = Object.values(cmsData).join('');

    if(!cmsData || cmsData?.length === 0) return <SchoolNoData />

    return (
        <>
            <ReactParserDynamic html={combineHTML} data={data} searchParams={resolvedSearchParams} params={school} schoolId={schoolId} />
        </>
    )
}