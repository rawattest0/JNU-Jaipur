"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Grid } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import Link from "next/link";
import { BASE_URL } from "@/config/config";
import "swiper/css/grid";
import { useEffect, useState } from "react";


interface ResearchSlider{
    name:string;
    image:string;
    slug:string;
}

interface ResearchSliderInterface{
    data:ResearchSlider[]
}

export default function ResearchSlider({data}:ResearchSliderInterface) {
      const [isMobile, setIsMobile] = useState(false);

        useEffect(() => {
            const handleResize = () => {
                setIsMobile(window.innerWidth < 992);
            };

            handleResize();

            window.addEventListener("resize", handleResize);

            return () => {
                window.removeEventListener("resize", handleResize);
            };
        }, []);

    return (
        <div className="research_slider_section">
          <Swiper
    modules={[Navigation, Autoplay, Grid]}
    className="research_swiper"
    autoplay={{
        delay: 3000,
        disableOnInteraction: false,
    }}
    speed={2000}
    slidesPerView={1}
    spaceBetween={0}
    effect="slide"
    navigation={{
        nextEl: ".arival-next",
        prevEl: ".arival-prev",
    }}
    grabCursor={true}
    breakpoints={{
        0: {
            slidesPerView: 2,
            spaceBetween: 10,
            autoplay: false,
            grid: {
                rows: 2,
                fill: "row",
            },
        },
        768: {
            slidesPerView: 2,
           spaceBetween: 10,
            grid: {
                rows: 2,
                fill: "row",
            },
        },
        992: {
            slidesPerView: 3,
            spaceBetween: 0,
            grid: {
                rows: 1,
            },
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 0,
            grid: {
                rows: 1,
            },
        },
    }}
>
    {data?.map((item, idx) => (
        <SwiperSlide key={idx}>
            <div className="research_slider_bx image">
                <figure>
                    <Image
                        width={636}
                        height={610}
                        loading="lazy"
                        src={item.image}
                        alt={item.name}
                        className="img-fluid"
                    />
                </figure>

                {item?.name && (
                    <div className="research_bx_bottom">
                        <p dangerouslySetInnerHTML={{ __html: item.name }} />
                    </div>
                )}
            </div>
        </SwiperSlide>
    ))}
</Swiper>
        </div>
    );
}