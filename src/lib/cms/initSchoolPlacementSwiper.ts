
import Swiper from "swiper";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export async function initSchoolPlacementSwiper(
  root: HTMLElement
): Promise<() => void> {

  const instances: Swiper[] = [];

  const elements = Array.from(
    root.querySelectorAll<HTMLElement>(
      ".school_placement_swiper:not([data-swiper-init])"
    )
  );

  elements.forEach((el) => {

    const paginationEl = el.querySelector<HTMLElement>(
      ".social_services_pagination"
    );

    const swiper = new Swiper(el, {
      modules: [ Autoplay],

      slidesPerView: 1,
      spaceBetween: 15,

      loop: true,
      speed: 800,

      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },

      pagination: paginationEl
        ? {
            el: paginationEl,
            clickable: true,
          }
        : false,

      observer: true,
      observeParents: true,
      observeSlideChildren: true,
    });

    el.setAttribute("data-swiper-init", "true");
    instances.push(swiper);
  });

  return () => {
    instances.forEach((s) => s.destroy(true, true));

    elements.forEach((el) => {
      el.removeAttribute("data-swiper-init");
    });
  };
}
