import Image from "next/image";

export default function ConvocationHeroBanner() {
  return (
    <section className="hero_banner">
      <div className="hero_swiper swiper">
        <div className="swiper-wrapper">
          <div className="swiper-slide swiper-slide-active">
            <div className="slider_inner">
              <div className="slidetitle_container">
                <div className="slider_title">
                  <blockquote
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="200"
                  >
                    15<sup>th</sup> Convocation
                  </blockquote>
                  <span
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="400"
                  >
                    Feb 14, 2026
                  </span>
                  <p
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay="600"
                  >
                    Jaipur National University&apos;s 15th Convocation was held on
                    February 14, 2026, celebrating the remarkable achievements
                    of its graduating class.
                  </p>
                  <div
                    className="banner_btn"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="200"
                  >
                    <a
                      href="/pdf/jnu-convocation-2026-14feb.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apply_now"
                    >
                      XV Convocation Souvenir
                    </a>
                  </div>
                </div>
              </div>
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/homepage/banner/slider01.webp"
                />
                <Image
                  src="/images/homepage/banner/slider01.webp"
                  alt="Jaipur National University 15th Convocation"
                  width={3271}
                  height={1832}
                  priority
                  className="img-fluid w-100 image"
                />
              </picture>
            </div>
          </div>
        </div>
        <div className="hero_pagination swiper-pagination"></div>
      </div>
    </section>
  );
}
