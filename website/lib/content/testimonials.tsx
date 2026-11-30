// Testimonials shown on the About page (rotating showcase).
import type { Testimonial } from '@/components/site/TestimonialShowcase'

export const testimonials: Testimonial[] = [
  {
    quote: <>I have known Rich for almost <strong>20+ years</strong>. He brings a very unique blend of street-smart savviness with disciplined brand and business-building concepts. His focus and calmness when the going gets tough allows him to see through issues and solution better than most people I know.</>,
    name: 'Shakir Moin', role: 'President, Coca-Cola North America', photo: '/media/39abad_927e2ba87e354a03a53032ebe03799d4.jpg',
    logos: [{ src: '/media/logo-cocacola.png', srcOnDark: '/media/logo-cocacola-white.png', alt: 'Coca-Cola', h: 22 }],
  },
  {
    quote: <>Rich Pham has been a much-trusted colleague and friend since we first worked together at Coca-Cola. His vast experience in FMCG is now significantly enhanced by his second highly successful career in creating exponential growth while heading up startup companies from scratch. This impressive track record makes him uniquely qualified for his latest role in executive coaching.</>,
    name: 'Seán D. Shilton', role: 'Former MD Gillette multiple markets / Former Region Manager Coca-Cola', photo: '/media/fb347a_ba7b28e4ea7a4259ad1aef50fc474686.jpg',
    logos: [{ src: '/media/logo-gillette.png', srcOnDark: '/media/logo-gillette.png', alt: 'Gillette', h: 17 }, { src: '/media/logo-cocacola.png', srcOnDark: '/media/logo-cocacola-white.png', alt: 'Coca-Cola', h: 22 }],
  },
  {
    quote: <>Rich sees the big picture when others are stuck in the weeds. His strategic direction consistently brings clarity and momentum to complex challenges.</>,
    name: 'Esther Nguyen', role: 'Founder/CEO POPS Worldwide', photo: '/media/0dc0b1_3916783094c544f3b707113793dd195c.jpg',
    logos: [{ src: '/media/logo-pops.png', srcOnDark: '/media/logo-pops.png', alt: 'POPS Worldwide', h: 26 }],
  },
  {
    quote: <>With a strong background in management and an ability to <strong>cut through the clutter</strong>, Rich is able to bring clarity, focus and practical solutions as a way to drive business momentum.</>,
    name: 'Winnie Khor', role: 'Former Senior Director, PepsiCo Inc.', photo: '/media/39abad_83b4bfc07b7d4fb293d3e2b060d1f2f6.jpg',
    logos: [{ src: '/media/logo-pepsico.png', srcOnDark: '/media/logo-pepsico.png', alt: 'PepsiCo', h: 18 }],
  },
]
