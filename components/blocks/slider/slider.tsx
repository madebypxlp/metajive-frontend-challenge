'use client'

import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import type { SwiperRef } from 'swiper/react'
import Image from 'next/image'
import 'swiper/css'

import styles from './slider.module.scss'
import type SliderProps from './slider.interface'
import { useSectionReveal } from '@/hooks/use_section_reveal'

const MIN_LOOP_SLIDES = 4

const SliderBlock = ({ headline, copy, slides }: SliderProps) => {
  const swiperRef = useRef<SwiperRef>(null)
  const rootRef = useSectionReveal<HTMLElement>()
  const copies = Math.ceil(MIN_LOOP_SLIDES / slides.length)
  const displaySlides = copies > 1 ? Array.from({ length: copies }).flatMap(() => slides) : slides

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={`${styles.header} container`}>
        <h2 className={styles.headline}>{headline}</h2>
        <p className={styles.copy}>{copy}</p>
      </div>

      <div className={styles.sliderWrapper}>
        <Swiper
          ref={swiperRef}
          modules={[Autoplay]}
          slidesPerView="auto"
          centeredSlides
          spaceBetween={16}
          loop={true}
          speed={600}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className={styles.swiper}
        >
          {displaySlides.map((slide, index) => (
            <SwiperSlide key={`${slide.src}-${index}`} className={styles.swiperSlide}>
              <div className={styles.slide}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  className={styles.slideImage}
                />
                {slide.caption && (
                  <p className={styles.caption}>{slide.caption}</p>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.controls}>
          <button
            className={styles.next}
            onClick={() => swiperRef.current?.swiper.slideNext()}
            aria-label="Next slide"
          >
            <img src="/images/arrow.svg" alt="" className={styles.arrow} />
          </button>
          <button
            className={styles.prev}
            onClick={() => swiperRef.current?.swiper.slidePrev()}
            aria-label="Previous slide"
          >
            <img src="/images/arrow.svg" alt="" className={`${styles.arrow} ${styles.arrowFlipped}`} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default SliderBlock
