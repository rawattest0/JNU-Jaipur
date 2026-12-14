import InnerHead from "@/components/header/InnerHead/InnerHead";
import apiFetch from "@/lib/api";
import NotFound from "@/app/not-found"
import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import '@/styles/inner.css'

export default async function ConvocationPageLayout({ children, params }:Readonly< { children: React.ReactNode, params:any }>) {
    const {slug} = await params;

    const {data, error} = await apiFetch(`cms/convocation-gallery`);

    if(error || !data.status){
        return <NotFound />;
    }

    const headData = data?.data

    return (
        <>
            <InnerHead headData={headData} />
            {children}
            {/* {data.data.sections.length == 0 ? <ComingSoon /> : children} */}
        </>
    )
}