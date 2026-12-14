import GalleryPageContent from "./GalleryPageContent";

interface SearchParams {
    page?: string;
    search?: string;
    duration?: string;
    school?: string;
    degree?: string;
    specialization?: string;
}

export default async function ConvocationGalleryPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const resolvedSearchParams = await searchParams;
    const currentPage = Number(resolvedSearchParams.page) || 1;

    return (
        <GalleryPageContent
            currentPage={currentPage}
            searchParams={resolvedSearchParams}
        />
    );
}