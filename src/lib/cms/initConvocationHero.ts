import type Swiper from "swiper";

const SELECTOR = ".hero_swiper:not([data-swiper-init])";

export async function InitConvocationHero(
  root: HTMLElement,
): Promise<() => void> {
  const sliders = root.querySelectorAll<HTMLElement>(SELECTOR);
  if (!sliders.length) return () => {};

  const [{ default: SwiperCore }, { Autoplay, EffectFade, Pagination }] =
    await Promise.all([import("swiper"), import("swiper/modules")]);
  await Promise.all([
    import("swiper/css"),
    import("swiper/css/effect-fade"),
    import("swiper/css/pagination"),
  ]);

  const instances: Swiper[] = [];

  sliders.forEach((slider) => {
    if (slider.dataset.swiperInit) return;

    const slides = slider.querySelectorAll(".swiper-slide");
    if (!slides.length) return;

    slider.dataset.swiperInit = "true";
    const hasMultipleSlides = slides.length > 1;
    const paginationEl =
      slider.querySelector<HTMLElement>(".hero_pagination");

    instances.push(
      new SwiperCore(slider, {
        modules: [Autoplay, EffectFade, Pagination],
        effect: "fade",
        fadeEffect: { crossFade: true },
        loop: hasMultipleSlides,
        speed: 500,
        autoplay: hasMultipleSlides
          ? {
              delay: 5000,
              disableOnInteraction: false,
            }
          : false,
        // pagination: paginationEl
        //   ? {
        //       el: paginationEl,
        //       clickable: true,
        //       renderBullet: (index: number, className: string) => {
        //         const number = index + 1;
        //         return `
        //           <span class="${className}">
        //             <span class="bullet-dot"></span>
        //             <span class="bullet-content">
        //               <span class="bullet-num">${number}</span>
        //               <svg class="progress-ring" width="24" height="24" viewBox="0 0 24 24">
        //                 <circle class="progressbg" cx="12" cy="12" r="11"></circle>
        //                 <circle class="progress" cx="12" cy="12" r="11"></circle>
        //               </svg>
        //             </span>
        //           </span>
        //         `;
        //       },
        //     }
        //   : undefined,
      }),
    );
  });

  return () => instances.forEach((swiper) => swiper.destroy(true, true));
}
