
import Swiper from "swiper";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export async function initPlacementsOverviewSlider(
  root: HTMLElement
): Promise<() => void> {

  const instances: Swiper[] = [];

  const elements = Array.from(
    root.querySelectorAll<HTMLElement>(
      ".placement_ovr_slider:not([data-swiper-init])"
    )
  );

  elements.forEach((el) => {

    const paginationEl = el.querySelector<HTMLElement>(
      ".swiper-pagination"
    );

    const swiper = new Swiper(el, {
      modules: [Pagination, Autoplay],

      slidesPerView: 4,
      spaceBetween: 20,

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

      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
      },

      observer: true,
      observeParents: true,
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
