"use client"
import PaginationWrapper from "@/components/pagination/PaginationWrapper";
import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

interface DataInterface {
    id: number
    image?: string | null;
    thumbnail?: string | null;
    title?: string | null;
    mapping_items?: {
        images?: Array<{ image?: string | null }> | null;
    } | null;
}

interface GalleryListProps {
    galleryData:{
        data: DataInterface[];
        current_page:number;
        last_page:number;
    }
}

export default function GalleryGrid({ galleryData }: GalleryListProps) {
    const [activeImages, setActiveImages] = useState<string[] | null>(null);

    return (
        <>
            <div className="gallery_grid">
                {galleryData?.data?.map((item, index) => {
                    const thumbnail = item.thumbnail?.trim() || item.image?.trim();
                    if (!thumbnail) return null;

                    return (
                        <a
                            key={item.id}
                            className="gallery_boxx"
                            href={thumbnail}
                            data-lightbox="event-gallery-page"
                            aria-label={`Open gallery image ${index + 1}`}
                            onClick={(event) => {
                                event.preventDefault();
                                const mappedImages = (item.mapping_items?.images ?? [])
                                    .map((mappedItem) => mappedItem.image?.trim())
                                    .filter((image): image is string => Boolean(image));
                                const images = [
                                    ...new Set([thumbnail, ...mappedImages]),
                                ];

                                setActiveImages(images);
                            }}
                        >
                            <Image
                                src={thumbnail}
                                alt={item.title || "Gallery image"}
                                width={760}
                                height={600}
                                loading="lazy"
                            />
                        </a>
                    );
                })}
            </div>
            <Lightbox
                open={activeImages !== null}
                close={() => setActiveImages(null)}
                slides={(activeImages ?? []).map((src) => ({ src }))}
                plugins={[Counter, Thumbnails]}
                controller={{ closeOnBackdropClick: true }}
                thumbnails={{
                    position: "bottom",
                    width: 100,
                    height: 70,
                    border: 2,
                    borderRadius: 4,
                    padding: 4,
                    gap: 10,
                    imageFit: "cover",
                    showToggle: true,
                }}
            />
            <PaginationWrapper
                currentPage={galleryData?.current_page || 1}
                totalPages={galleryData?.last_page || 1}
                paginationMode="path"
            />
        </>
    );
}