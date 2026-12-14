"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";

import "swiper/css";
import "swiper/css/navigation";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

interface ConvocationGallery {
  title?: string | null;
  thumbnail?: string | null;
  slug?: string | null;
  show_on_convocation?: boolean | string | null;
  mapping_items?: {
    images?: Array<{ image?: string | null }> | null;
  } | null;
}

interface GalleryGroup {
  key: string;
  title: string;
  thumbnail: string;
  popupImages: string[];
}

function getGalleryGroups(
  galleries: ConvocationGallery[] | null | undefined,
): GalleryGroup[] {
  return (galleries ?? []).flatMap((gallery, i): GalleryGroup[] => {
    if (
      gallery.show_on_convocation !== true &&
      gallery.show_on_convocation !== "true"
    ) {
      return [];
    }

    const thumbnail = gallery.thumbnail?.trim();
    const mappedImages = (gallery.mapping_items?.images ?? [])
      .map((item) => item.image?.trim())
      .filter((image): image is string => Boolean(image));

    // Popup shows only this gallery's mapping_items images.
    // If a gallery has none, fall back to its thumbnail so the popup isn't empty.
    const popupImages = [...new Set(mappedImages)];
    const mainImage = thumbnail || popupImages[0];
    if (!mainImage) return [];

    return [
      {
        key: gallery.slug || `${i}`,
        title: gallery.title?.trim() || "Convocation",
        thumbnail: mainImage,
        popupImages: popupImages.length ? popupImages : [mainImage],
      },
    ];
  });
}

export default function ConvocationGallerySection({
  data,
}: {
  data?: ConvocationGallery[] | null;
}) {
  const groups = useMemo(() => getGalleryGroups(data), [data]);
  const [activeGroup, setActiveGroup] = useState<GalleryGroup | null>(null);

  return (
    <div className="full-width">
      <div className="max-content-lg pe-lg-0 me-lg-0">
        <div className="alumni_slider_section">
          <Swiper
            className="alumni_swiper"
            modules={[Navigation]}
            navigation={{
              nextEl: ".alumni-next",
              prevEl: ".alumni-prev",
            }}
            slidesPerView={1.15}
            spaceBetween={12}
            breakpoints={{
              576: { slidesPerView: 2, spaceBetween: 12 },
              992: { slidesPerView: 3, spaceBetween: 3 },
              1200: { slidesPerView: 3.7, spaceBetween: 3 },
            }}
          >
            {groups.map((group) => (
              <SwiperSlide key={group.key}>
                <figure className="gallery_boxx">
                  <a
                    href={group.thumbnail}
                    aria-label={`Open ${group.title} gallery`}
                    onClick={(event) => {
                      event.preventDefault();
                      setActiveGroup(group);
                    }}
                  >
                    <Image
                      src={group.thumbnail}
                      alt={group.title}
                      width={900}
                      height={650}
                      unoptimized
                      className="img-fluid w-100"
                    />
                  </a>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>

          {groups.length === 0 && (
            <p className="container">No convocation gallery images available.</p>
          )}
        </div>
      </div>

      <Lightbox
        open={activeGroup !== null}
        close={() => setActiveGroup(null)}
        slides={(activeGroup?.popupImages ?? []).map((src) => ({
          src,
          title: activeGroup?.title,
        }))}
        plugins={[Counter]}
        controller={{ closeOnBackdropClick: true }}
      />
    </div>
  );
}