"use client"
import { usePathname, useRouter } from "next/navigation";
import Pagination from "./Pagination";

export default function PaginationWrapper({ currentPage, totalPages, paginationMode = "query" }: {
    currentPage: number;
    totalPages: number;
    paginationMode?: "query" | "path";
}) {

    const router = useRouter();
    const pathname = usePathname();

    const handlePageChange = (page:number) => {
        if (paginationMode === "path") {
            const basePath = pathname.replace(/\/page\/\d+$/, "");
            router.push(page === 1 ? basePath : `${basePath}/page/${page}`);
            return;
        }

        router.push(`${pathname}?page=${page}`)
    }

    return (
        <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            maxVisiblePages={5}
        />
    )
}