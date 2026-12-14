
import type Swiper from "swiper";

const SELECTOR = ".school_placement_logo_swiper";

export async function InitPlacementSwiper(
  root: HTMLElement
): Promise<() => void> {

  const sliders = root.querySelectorAll<HTMLElement>(SELECTOR);
  if (!sliders.length) return () => {};

  const [{ default: SwiperCore }, { Pagination, Autoplay, Navigation }] =
    await Promise.all([
      import("swiper"),
      import("swiper/modules"),
    ]);

  await Promise.all([
    import("swiper/css"),
    import("swiper/css/pagination"),
    import("swiper/css/navigation"),
  ]);

  const instances: Swiper[] = [];
  const initializedEls: HTMLElement[] = [];

  sliders.forEach((slider) => {
    if (slider.dataset.swiperInit) return;

    const paginationEl = slider.querySelector<HTMLElement>(
      ".palment_pagination"
    );

    const nextEl = slider.querySelector<HTMLElement>(".arival-next");
    const prevEl = slider.querySelector<HTMLElement>(".arival-prev");

    const swiper = new SwiperCore(slider, {
      modules: [Pagination, Autoplay, Navigation],

      loop: true,

      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },

      speed: 2000,
      slidesPerView: 1,
      spaceBetween: 0,
      effect: "slide",
      grabCursor: true,

      navigation:
        nextEl && prevEl
          ? {
              nextEl,
              prevEl,
            }
          : false,

      pagination: paginationEl
        ? {
            el: paginationEl,
            clickable: true,
          }
        : false,

      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 0,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 0,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 0,
        },
        1200: {
          slidesPerView: 6,
          spaceBetween: 0,
        },
      },
    });

    slider.dataset.swiperInit = "true";
    initializedEls.push(slider);
    instances.push(swiper);
  });

  return () => {
    instances.forEach((s) => s.destroy(true, true));

    initializedEls.forEach((el) => {
      delete el.dataset.swiperInit;
    });
  };
}
