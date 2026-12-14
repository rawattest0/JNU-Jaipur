"use client";

import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

interface INews{
  name:string;
  slug:string;
  image:string;
}

const pastConvocations = [
  { title: "14th", image: "/images/14th-convocation.webp" },
  { title: "13th", image: "/images/13th-convocation.webp" },
  { title: "12th", image: "/images/12th-convocation.webp" },
  { title: "11th", image: "/images/eleventh-convocation.webp" },
];

export default function ConvocationEventsSection({data}:{data:INews[]}) {

  return (
    <div className="research_slider_section">
      <Swiper
        className="research_swiper"
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        slidesPerView={1.15}
        spaceBetween={12}
        breakpoints={{
          576: { slidesPerView: 2, spaceBetween: 12 },
          992: { slidesPerView: 3, spaceBetween: 0 },
          1200: { slidesPerView: 4, spaceBetween: 0 },
        }}
      >
        {data.map((event) => (
          <SwiperSlide key={event.name}>
            <div className="research_slider_bx image">
              <figure>
                <Image
                  src={event.image}
                  alt={`${event.name} Convocation`}
                  width={636}
                  height={610}
                  className="img-fluid"
                />
              </figure>
              <div className="research_bx_bottom">
                <p dangerouslySetInnerHTML={{__html:event.name}} />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
