import { useSEO } from '@/hooks/useSEO';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Trees,
  TrendingUp,
  Building2,
  Plane,
  Route,
  Factory,
  Quote,
  CheckCircle2,
  Phone,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';
import VentureCard from '@/components/VentureCard';
import AnimatedNumber from '@/components/AnimatedNumber';
import { ventures } from '@/data/ventures';

const stats = [
  { value: 11, suffix: '', label: 'Premium Ventures' },
  { value: 1390, suffix: '+', label: 'Plots Delivered' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Happy Families' },
];

const heroSlides = [
  {
    title: 'Shamshabad Real Estate — HMDA & DTCP Open Plots in ',
    highlight: 'Shamshabad',
    subtitle:
      'HMDA & DTCP approved premium plotted developments in the fastest-growing real estate corridor of South Hyderabad — near ORR, International Airport & Electronic SEZ.',
  },
  {
    title: 'High-Return Real Estate Investments in ',
    highlight: 'South Hyderabad',
    subtitle:
      'Plots in Shamshabad have appreciated 2.5x–4x over the past decade. Invest today in HMDA & DTCP approved layouts with clear titles and ready infrastructure.',
  },
  {
    title: 'Shamshabad Real Estate — ',
    highlight: 'The Future Hub',
    subtitle:
      'With the airport, ORR, Pharma City and Regional Ring Road driving growth, Shamshabad is Hyderabad\'s most strategically located corridor for residential plots.',
  },
  {
    title: 'Premium Property in South ',
    highlight: 'Hyderabad',
    subtitle:
      'From gated communities to township-scale layouts, our 11 ventures offer every price point and lifestyle — backed by legal clarity and complete civic amenities.',
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: 'Clear Titles & Approvals',
    desc: 'Every venture carries HMDA or DTCP approval with clear, marketable titles — verified by our legal team before launch.',
    image: '/why-choose-titles.jpg',
  },
  {
    icon: Trees,
    title: 'Green, Planned Layouts',
    desc: 'Avenue plantations, central parks and rainwater harvesting are standard in every venture — not add-ons.',
    image: '/why-choose-layouts.jpg',
  },
  {
    icon: TrendingUp,
    title: 'High-Growth Locations',
    desc: "Our ventures sit on Shamshabad's fastest-appreciating micro-locations, near the airport and ORR.",
    image: '/why-choose-locations.jpg',
  },
  {
    icon: Building2,
    title: 'Ready Infrastructure',
    desc: 'Black-top roads, underground drainage, water supply and street lighting are delivered before handover.',
    image: '/why-choose-infrastructure.jpg',
  },
];

const locationHighlights = [
  {
    icon: Plane,
    title: 'Rajiv Gandhi International Airport',
    desc: 'India\'s busiest airport by passenger growth — 3 to 25 minutes from our ventures.',
    image: '/location-airport.jpg',
    alt: 'Rajiv Gandhi International Airport near Shamshabad real estate open plots',
  },
  {
    icon: Route,
    title: 'Outer Ring Road',
    desc: 'Seamless 30-minute connectivity to HITEC City, Financial District and Gachibowli.',
    image: '/location-orr.jpg',
    alt: 'Outer Ring Road (ORR) expressway connectivity to Shamshabad open plots',
  },
  {
    icon: Factory,
    title: 'Pharma City & SEZs',
    desc: 'The world\'s largest pharma cluster and multiple SEZs drive workforce demand and rentals.',
    image: '/location-pharma.jpg',
    alt: 'Hyderabad Pharma City and SEZ growth corridor near Shamshabad plots',
  },
];

const testimonials = [
  {
    quote:
      'I bought a plot in Moghul Gardens in 2021 and the value has nearly doubled. The Shamshabad Real Estate team handled everything — legal checks, registration, the lot. Truly professional.',
    name: 'Ramesh K.',
    role: 'Investor, Moghul Gardens',
  },
  {
    quote:
      'As an NRI, I was hesitant to buy land remotely. Their team sent me video site visits, clear documents and even helped with power of attorney. The plot in Grand Ville is now my retirement home.',
    name: 'Dr. Anitha Reddy',
    role: 'NRI Buyer, Grand Ville',
  },
  {
    quote:
      'We compared five layouts before choosing Amity Park. The transparency and the quality of roads and drainage already completed won us over. No empty promises.',
    name: 'Srinivas & Lakshmi',
    role: 'Home Builders, Amity Park',
  },
];

const homeFaqs = [
  {
    q: 'What types of properties does Shamshabad Real Estate offer?',
    a: 'We specialise in HMDA and DTCP approved open residential plots, gated community layouts, resale plots, and investment properties across Shamshabad, Gandiguda, Narkhuda, Cherlaguda, Jukal, and nearby South Hyderabad growth corridors.',
  },
  {
    q: 'Are your ventures HMDA or DTCP approved?',
    a: 'Yes. Every venture in our 11-project portfolio carries either HMDA or DTCP layout approval, such as Moghul Gardens, Grand Ville, Park City, Green City, and Indica Homes (HMDA), as well as Amity Park, GPR Millinium Medows, and RK Township (DTCP).',
  },
  {
    q: 'How can I verify plot documents before buying in Shamshabad?',
    a: 'Before booking, our team helps you verify the HMDA or DTCP layout approval copy, clear title and link documents, and Encumbrance Certificate (EC), and we welcome independent verification by your property lawyer.',
  },
  {
    q: 'Do you arrange free site visits for buyers and NRIs?',
    a: 'Yes. We provide complimentary guided site visits to any of our Shamshabad ventures, as well as live video walkthroughs and power-of-attorney guidance for NRI buyers.',
  },
];

export default function Home() {
  useSEO({
    title: `Plots for Sale in Shamshabad, Hyderabad | HMDA & DTCP Open Plots`,
    description: `Buy HMDA & DTCP approved open plots for sale in Shamshabad, Hyderabad. Explore 11 gated ventures near RGIA Airport, ORR & Pharma City with clear titles and best land rates.`,
    canonicalUrl: `https://www.shamshabadrealestate.in/`,
    keywords: `plots for sale in Shamshabad, open plots in shamshabad, open plots for sale in shamshabad, plot for sale in shamshabad hyderabad, hmda open plots in shamshabad, property for sale in shamshabad, properties for sale in shamshabad, commercial property for sale in shamshabad, Shamshabad land rates`,
    ogImage: `https://www.shamshabadrealestate.in/park-city-1.jpg`,
  });

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          <img width="1920" height="1200"
              src="https://images.pexels.com/photos/6875496/pexels-photo-6875496.jpeg?auto=compress&cs=tinysrgb&w=1920"
              srcSet="https://images.pexels.com/photos/6875496/pexels-photo-6875496.jpeg?auto=compress&cs=tinysrgb&w=640 640w, https://images.pexels.com/photos/6875496/pexels-photo-6875496.jpeg?auto=compress&cs=tinysrgb&w=1024 1024w, https://images.pexels.com/photos/6875496/pexels-photo-6875496.jpeg?auto=compress&cs=tinysrgb&w=1920 1920w"
              sizes="100vw"
              fetchPriority="high"
              alt="Aerial view of Shamshabad real estate and HMDA approved premium open plots in South Hyderabad"
              className="h-full w-full object-cover"
            />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald/90 via-emerald/70 to-emerald/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald/60 via-transparent to-emerald/20" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 w-full">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-gold-light animate-fadeIn">
              Hyderabad's Premier Real Estate Partner
            </p>

            {/* Slideshow track — all slides in a horizontal row, translated as one unit */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {heroSlides.map((s, i) => (
                  <div key={i} className="w-full shrink-0 pr-2">
                    {i === 0 ? (
                      <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-ivory">
                        {s.title}
                        <span className="text-gold">{s.highlight}</span>
                      </h1>
                    ) : (
                      <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-ivory">
                        {s.title}
                        <span className="text-gold">{s.highlight}</span>
                      </h2>
                    )}
                    <p className="mt-6 text-lg leading-relaxed text-ivory/80 max-w-xl min-h-[120px]">
                      {s.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide indicators */}
            <div className="mt-5 flex items-center gap-2.5">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide
                      ? 'w-8 bg-gold'
                      : 'w-2 bg-ivory/40 hover:bg-ivory/60'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/ventures" className="btn-primary">
                Explore Ventures
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-glass-light">
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-gold/50 pt-2">
            <div className="h-2 w-1 rounded-full bg-gold animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-emerald py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="text-center">
                  <AnimatedNumber value={s.value} suffix={s.suffix} duration={2000} />
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory/60">
                    {s.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="pt-20 pb-10 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div className="relative">
                <img width="940" height="650" loading="lazy"
                  src="https://images.pexels.com/photos/8815909/pexels-photo-8815909.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Shamshabad Real Estate experts shaking hands with a new plot buyer after a successful registration"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 hidden sm:block rounded-2xl bg-gold p-6 shadow-xl">
                  <AnimatedNumber value={10} suffix="+" className="font-serif text-3xl font-bold text-emerald" duration={2000} />
                  <div className="text-xs uppercase tracking-wider text-emerald/80">
                    Years of Trust
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div>
                <p className="eyebrow mb-3">About Us</p>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-emerald leading-tight">
                  Trusted Real Estate Partner in South Hyderabad
                </h2>
                <div className="gold-divider mt-5" />
                <p className="mt-5 text-ink-mid leading-relaxed">
                  Looking for a plot for sale in Shamshabad Hyderabad? Shamshabad
                  Real Estate is your trusted real estate partner, helping
                  buyers and sellers connect with the right opportunities
                  across Shamshabad, Tukkuguda, Maheshwaram, Mansanpally,
                  Kandukur and nearby developing areas.
                </p>
                <p className="mt-4 text-ink-mid leading-relaxed">
                  We specialise in property for sale in Shamshabad — including
                  HMDA &amp; DTCP approved residential layouts, open plots, resale
                  plots, and commercial property for sale in Shamshabad near
                  major highway and airport corridors. Whether you're a
                  first-time buyer or an experienced investor comparing
                  properties for sale in Shamshabad, our team is committed to
                  helping you find the right property at the right price.
                </p>
                <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:gap-3 transition-all">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured ventures */}
      <section className="pt-12 pb-20 lg:py-28 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Featured Ventures"
            subtitle="Explore our portfolio of HMDA open plots in Shamshabad and DTCP approved residential ventures across the corridor, each with clear titles and complete civic amenities."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {ventures.slice(0, 6).map((v, i) => (
              <ScrollReveal key={v.slug} delay={i * 100}>
                <VentureCard venture={v} />
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/ventures" className="btn-dark">
              View All Ventures
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built on Trust, Delivered with Excellence"
            subtitle="We don't just sell plots — we deliver investment-grade land with infrastructure, legal clarity and long-term value."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="group h-full rounded-2xl bg-white shadow-lg ring-1 ring-emerald/5 overflow-hidden transition-all duration-500 hover:shadow-xl hover:ring-gold/20 hover:-translate-y-1">
                  {item.image && (
                    <div className="relative h-48 w-full overflow-hidden">
                      <img width="1920" height="1080" loading="lazy"
                        src={item.image}
                        alt={`${item.title} - Shamshabad Real Estate highlights and features`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald/90 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold text-emerald shadow-lg">
                        <item.icon className="h-5 w-5" />
                      </div>
                    </div>
                  )}
                  <div className="p-7">
                    {!item.image && (
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald text-gold transition-all group-hover:bg-gold group-hover:text-emerald">
                        <item.icon className="h-7 w-7" />
                      </div>
                    )}
                    <h3 className={`font-serif text-xl font-bold text-emerald ${!item.image ? 'mt-5' : ''}`}>
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-mid">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location highlights */}
      <section className="py-20 lg:py-28 bg-emerald relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img width="1920" height="800" loading="lazy"
            src="https://images.pexels.com/photos/4456656/pexels-photo-4456656.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Hyderabad skyline representing the fast-growing real estate market in the Shamshabad corridor"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Location Advantage"
            title="Shamshabad — The Growth Corridor"
            subtitle="Three mega-infrastructure anchors make Shamshabad the most strategically located real estate corridor in Hyderabad."
            light
          />
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {locationHighlights.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 120}>
                <div className="group h-full overflow-hidden rounded-2xl bg-emerald-mid/60 ring-1 ring-gold/20 transition-all duration-500 hover:bg-emerald-mid/80 hover:ring-gold/40 hover:-translate-y-1">
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      width="1280"
                      height="720"
                      loading="lazy"
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald/90 via-transparent to-transparent opacity-85" />
                    <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-emerald shadow-lg">
                      <item.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-xl font-bold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Buyers Say"
            subtitle="Real stories from families and investors who chose Shamshabad Real Estate."
          />
          <div className="mt-14 grid md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 120}>
                <div className="h-full rounded-2xl bg-white p-8 shadow-lg ring-1 ring-emerald/5">
                  <Quote className="h-8 w-8 text-gold/40" />
                  <p className="mt-4 text-sm leading-relaxed text-ink-mid italic">
                    "{t.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-cream pt-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald font-serif text-lg font-bold text-gold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-emerald">{t.name}</div>
                      <div className="text-xs text-ink-light">{t.role}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Frequently Asked Questions"
            subtitle="Clear answers about buying HMDA & DTCP approved open plots in Shamshabad."
          />
          <div className="mt-12 space-y-5">
            {homeFaqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-cream/60 p-6 ring-1 ring-emerald/10"
              >
                <h3 className="font-serif text-lg font-bold text-emerald">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-mid">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-footer relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img width="1920" height="800" loading="lazy"
            src="https://images.pexels.com/photos/2516858/pexels-photo-2516858.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Subtle background showing residential property investments in South Hyderabad"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="eyebrow text-gold mb-4">Ready to Invest?</p>
            <h2 className="font-serif text-3xl lg:text-5xl font-bold text-ivory leading-tight">
              Let's Find Your Perfect Plot in Shamshabad
            </h2>
            <p className="mt-5 text-ivory/70 max-w-2xl mx-auto leading-relaxed">
              Schedule a free site visit or talk to our team about your budget
              and goals. We'll guide you to the right venture — no pressure,
              no gimmicks.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                <Phone className="h-4 w-4" />
                Schedule a Site Visit
              </Link>
              <Link to="/ventures" className="btn-glass-light">
                Browse Ventures
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-ivory/60">
              {['Free Site Visits', 'Clear Legal Titles', 'Bank Loan Assistance', 'NRI Support'].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold" />
                  {item}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}


