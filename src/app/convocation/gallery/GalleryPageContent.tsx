import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import GalleryGrid from "./GalleryGrid";
import "@/styles/convocation/convocation-home.css";

interface SearchParams {
    search?: string;
    duration?: string;
    school?: string;
    degree?: string;
    specialization?: string;
}

interface GalleryDataInterface {
    title: string;
    thumbnail: string;
    date: string | null;
    image: string;
    slug: string;
    id: number;
    mapping_items?: {
        images?: Array<{ image?: string | null }> | null;
    } | null;
}

interface GalleryResponseInterface {
    status: boolean;
    data: {
        data: GalleryDataInterface[];
        current_page: number;
        last_page: number;
    };
}

export default async function GalleryPageContent({
    currentPage,
    searchParams,
}: {
    currentPage: number;
    searchParams: SearchParams;
}) {
    const { data, error } = await apiFetch(`convocation-gallery?page=${currentPage}`);

    if (error) {
        throw new Error("Failed to load Galleries");
    }

    const galleryResponse = data as GalleryResponseInterface | null;
    const galleryPage = galleryResponse?.data;
    const combinedHtml = Object.values(data?.data?.sections ?? {}).join("");

    return (
        <div className="gallery_sec leadership_detail_section">
            <div className="container">
                <GalleryGrid galleryData={galleryPage ?? { data: [], current_page: 1, last_page: 1 }} />
                <ReactParserDynamic html={combinedHtml} searchParams={searchParams} />
            </div>
        </div>
    );
}
