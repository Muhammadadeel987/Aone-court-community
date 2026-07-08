import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import hero1 from '../assets/hero-slide-1.webp'
import heroSlide2 from '../assets/hero-slide-2.png'
import hero3plain from '../assets/hero-slide-3.jpg'

export default function HeroSlider({ t, dir, lang, navigate }){
  const slides = [
    {
      id: 1,
      title: t.hero.title,
      subtitle: t.hero.slideOneSubtitle,
      img: hero1,
    },
    {
      id: 2,
      title: t.hero.marketplaceTitle,
      subtitle: t.hero.slideTwoSubtitle,
      img: heroSlide2,
    },
    { id: 3, plain: true, img: hero3plain },
  ]

  const isRtl = dir === 'rtl' || lang === 'ar'

  const renderHighlightedTitle = (title, highlight) => {
    if (!highlight) return title

    const normalizedTitle = title.toLowerCase()
    const normalizedHighlight = highlight.toLowerCase()
    const index = normalizedTitle.indexOf(normalizedHighlight)

    if (index === -1) return title

    const before = title.slice(0, index)
    const highlighted = title.slice(index, index + highlight.length)
    const after = title.slice(index + highlight.length)

    return (
      <>
        {before}
        <span className="text-[#C9A84C]">{highlighted}</span>
        {after}
      </>
    )
  }

  return (
    <section className="relative overflow-hidden bg-white">
      <Swiper
        key={`${lang}-${dir}`}
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 10000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        slidesPerView={1}
        initialSlide={0}
        dir={isRtl ? 'rtl' : 'ltr'}
        rtl={isRtl}
        className="h-[620px] bg-white"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.id}>
            {s.plain ? (
              <div className="relative h-[620px] w-full bg-white">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${s.img})`, backgroundColor: '#fff' }}
                />
              </div>
            ) : (
              <div className="relative h-[620px] w-full bg-white flex items-center">
                <div className="max-w-[1250px] mx-auto py-6 lg:py-0 px-6 flex flex-col lg:flex-row items-center h-full gap-8 w-full">
                  <div className="w-full lg:w-1/2 text-[#0b0b0b]">
                    <h1 className="text-4xl font-extrabold mb-4 text-[#0b0b0b]">
                      {s.id === 1
                        ? renderHighlightedTitle(s.title, t.hero.slideOneHighlight)
                        : renderHighlightedTitle(s.title, t.hero.slideTwoHighlight)}
                    </h1>
                    <p className="mb-6 text-xl text-[#0b0b0b]">{s.subtitle}</p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => navigate && navigate('/login')}
                        className="px-5 py-3 text-lg font-bold bg-[#C9A84C] text-[#0b0b0b] rounded"
                      >
                        {t.hero.cta}
                      </button>
                    </div>
                  </div>
                  <div className="w-full sm:w-[500px] lg:w-1/2 flex justify-center mt-6 lg:mt-0">
                    <img
                      src={s.img}
                      alt="hero"
                      className={`w-auto lg:w-[580px] object-cover rounded ${s.id === 1 ? 'h-[200px] sm:h-[300px] lg:h-auto object-top -scale-x-100' : 'h-full sm:h-[340px] lg:h-[400px]'}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

