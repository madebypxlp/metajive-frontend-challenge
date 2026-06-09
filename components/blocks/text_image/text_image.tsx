"use client"
import Image from 'next/image'
import styles from './text_image.module.scss'
import { Typography } from '@/components/molecules/typography'
import { Button } from '@/components/molecules/button'
import { useRef } from 'react'
import { useScrollFadeIn } from '@/hooks/useScrollFadeIn'

/**
 * Task A — Text + Image
 *
 * Left: image. Right: headline, WYSIWYG copy, and two buttons wired to
 * `mailto:` and `tel:`. Match the Figma spacing, breakpoints and type.
 *
 * This is a server component. Content may be hardcoded for the challenge.
 */
export const TextImageBlock = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useScrollFadeIn([imageRef, headingRef, bodyRef, buttonsRef]);
  return (
    <section className={`${styles.root} container bg-navy-dark section-padding`}>
      <div className="content-padding space-y-8 column-gap-responsive bg-gradient-to-b from-navy-light to-navy-dark grid grid-cols-1 md:grid-cols-2 rounded-3xl">

        <div ref={imageRef} className="aspect-square relative col-span-full md:col-span-1 min-w-[334px]">
          <Image
            src="/bar-bg.jpg"
            alt="a few shelves containing various bottles of alcohol, with a mirror behind them reflecting the rest of the bar"
            className="object-cover w-full h-full rounded-2xl"
            fill
          />
        </div>

        <div className="col-span-full flex flex-col space-y-8 md:col-span-1 lg:justify-center">

          <div className="space-y-6">
            <div ref={headingRef}>
              <Typography as="h" level={2}>Book the Freezer</Typography>
              <Typography as="h" level={3}>Don’t wait to enjoy The FREEZER, an experience unlike any other!</Typography>
            </div>
            <div className="md:mt-20">
              <div ref={bodyRef}>
                <Typography as="p" color='text-white/50'>To schedule a tour or book your private screening, please contact Harkings at Camelview.</Typography>
              </div>
            </div>
          </div>

          <div ref={buttonsRef} className="flex flex-col gap-8 items-start md:gap-4">
            <Button as="a" href="mailto:example@example.com">
              <Typography as="span" size="text-small">Send Us an Email</Typography>
            </Button>
            <Button as="a" href="tel:(123) 456-7890" variant="outline">
              <Typography as="span" size="text-small">(123) 456-7890</Typography>
            </Button>
          </div>

        </div>
      </div>
    </section>
  )
}