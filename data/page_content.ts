import type TextImageProps from '@/components/blocks/text_image/text_image.interface'
import type SliderProps from '@/components/blocks/slider/slider.interface'
import type ThreeUpProps from '@/components/blocks/three_up/three_up.interface'

export const textImageContent: TextImageProps = {
  title: 'Book the Freezer',
  lead: "Don't wait to enjoy The FREEZER, an experience unlike any other!",
  description:
    'To schedule a tour or book your private screening, please contact Harkings at Camelview.',
  image: {
    src: '/images/image.png',
    alt: 'The Freezer private cinema experience',
    width: 319,
    height: 319,
  },
  ctas: [
    {
      label: 'Send Us an Email',
      href: 'mailto:info@thefreezer.com',
      variant: 'primary',
    },
    {
      label: '(123) 456-7890',
      href: 'tel:+11234567890',
      variant: 'outline',
      ariaLabel: 'Call us at (123) 456-7890',
    },
  ],
}

export const threeUpContent: ThreeUpProps = {
  headline: 'Other premium large format experiences',
  copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris aliquam eleifend dui, at sollicitudin nibh facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  initialPosts: [
    {
      id: 1,
      title: 'Ciné 1® XL',
      excerpt:
        'This auditorium is the pinnacle of motion picture presentation with the largest screens and the very best in projection and sound technology.',
      date: '2026-01-01T00:00:00.000Z',
      imageUrl: '/images/post-img-1.png',
      url: '/experiences/cine-1-xl',
    },
    {
      id: 2,
      title: 'Ciné Capri®',
      excerpt:
        'The Ciné Capri® auditorium is the pinnacle of motion picture presentation with the largest screens and the very best in projection and sound technology.',
      date: '2026-01-02T00:00:00.000Z',
      imageUrl: '/images/post-img-2.png',
      url: '/experiences/cine-capri',
    },
    {
      id: 3,
      title: 'IMAX®',
      excerpt:
        'Harkins IMAX® at Arizona Mills is the largest IMAX screen in Arizona! It features Harkins Ultimate Rocker® – high back, rocking loveseats, an expanded concession stand and the most technologically advanced digital IMAX projection and sound system available today.',
      date: '2026-01-03T00:00:00.000Z',
      imageUrl: '/images/post-img-3.png',
      url: '/experiences/imax',
    },
  ],
}

export const sliderContent: SliderProps = {
  headline: 'Book the freezer, sample headline',
  copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris aliquam eleifend dui, at sollicitudin nibh facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  slides: [
    {
      src: '/images/slider-img.png',
      alt: 'The Freezer cinema experience',
      width: 660,
      height: 300,
      caption: 'Lorem ipsum dolor sit amet',
    },
    {
      src: '/images/slider-img-2.png',
      alt: 'Premium large format screening',
      width: 1200,
      height: 503,
      caption: 'Lorem ipsum dolor sit amet',
    },
    {
      src: '/images/slider-img-3.png',
      alt: 'Private screening room',
      width: 480,
      height: 360,
      caption: 'Lorem ipsum dolor sit amet',
    },
  ],
}
