import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import '@/styles/convocation/convocation-style.css'

interface SearchParams{
    search?:string;
    duration?:string;
    school?:string;
    degree?:string;
    specialization?:string;
}

export default async function ConvocationAboutPage({params, searchParams}:{params:Promise<{slug:string}>, searchParams:Promise<SearchParams>}){
    const {slug} = await params;
    const resolvedSearchParams = await searchParams;
    const {data, error} = await apiFetch(`cms/convocation-contact-us`);

    const combinedHtml = Object.values(data?.data?.sections ?? {}).join(''); 

    return(
        <ReactParserDynamic html={combinedHtml} searchParams={resolvedSearchParams} />
    )
}