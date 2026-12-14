import GalleryPageContent from "../../GalleryPageContent";

interface SearchParams {
    search?: string;
    duration?: string;
    school?: string;
    degree?: string;
    specialization?: string;
}

export default async function ConvocationGalleryPageNumber({
    params,
    searchParams,
}: {
    params: Promise<{ page: string }>;
    searchParams: Promise<SearchParams>;
}) {
    const [{ page }, resolvedSearchParams] = await Promise.all([params, searchParams]);
    const currentPage = Number(page) || 1;

    return (
        <GalleryPageContent
            currentPage={currentPage}
            searchParams={resolvedSearchParams}
        />
    );
}
