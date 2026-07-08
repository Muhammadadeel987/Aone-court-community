import React, { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";

import "swiper/css";

export default function CommunityTestimonials({ t }) {
  const swiperRef = useRef(null);
  const [active, setActive] = useState(0);

  const testimonials = t.testimonials.items.map((item, index) => ({
    ...item,
    image:
      [
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600",
      ][index % 6],
  }));

  const carouselItems = [...testimonials, ...testimonials];

  return (
    <section className="bg-[#F8F5EF] py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
        <h2 className="text-center text-[#C9A84C] text-4xl md:text-[64px] font-black mb-20">
          {t.testimonials.heading}
        </h2>

        <Swiper
          modules={[Autoplay]}
          loop
          slidesPerView={3}
          spaceBetween={8}
          speed={700}
          initialSlide={0}
          grabCursor
          allowTouchMove
          touchRatio={1}
          threshold={8}
          observer
          observeParents
          watchOverflow
          autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 6 },
            768: { slidesPerView: 3, spaceBetween: 8 },
            1200: { slidesPerView: 4, spaceBetween: 8 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onRealIndexChange={(swiper) => {
            setActive(swiper.realIndex % testimonials.length);
          }}
        >
          {carouselItems.map((item, index) => (
            <SwiperSlide key={`${item.name}-${index}`}>
              {({ isActive }) => (
                <div className="flex flex-col items-center transition-all duration-700">
                  <img
                    src={item.image}
                    alt=""
                    className={`rounded-full object-cover transition-all duration-700 ${
                      isActive ? "w-[110px] lg:w-[170px] h-[110px] lg:h-[170px] opacity-100" : "w-[100px] h-[100px] opacity-30"
                    }`}
                  />

                  <h3 className={`mt-5 font-bold ${isActive ? "text-[#C9A84C] text-[28px]" : "text-[#1C1C1C] text-[18px]"}`}>
                    {item.name}
                  </h3>

                  <p>{item.role}</p>

                  <span className="text-[#C9A84C] text-sm">{t.testimonials.company}</span>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center mt-12">
          <div className="w-[700px] min-h-[160px] border border-[#C9A84C] rounded-3xl flex items-center justify-center p-10">
            <p className="text-center text-[20px] text-[#1C1C1C]">
              "{testimonials[active % testimonials.length]?.review}"
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                swiperRef.current?.slideToLoop(index);
                setActive(index);
              }}
              className={`h-3 w-3 rounded-full ${active === index ? "bg-[#C9A84C]" : "bg-[#D7CFAE]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}