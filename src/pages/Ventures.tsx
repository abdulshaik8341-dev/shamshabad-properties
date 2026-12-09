import { useSEO } from '@/hooks/useSEO';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import VentureCard from '@/components/VentureCard';
import { ventures } from '@/data/ventures';

export default function Ventures() {
  useSEO({
    title: `Plots for Sale in Shamshabad | HMDA & DTCP Open Plots`,
    description: `Browse 11 HMDA & DTCP approved open plots for sale in Shamshabad, Hyderabad. Compare plot sizes (150–500 sq. yds), gated villa plots, amenities, and Shamshabad land rates.`,
    canonicalUrl: `https://www.shamshabadrealestate.in/ventures`,
    keywords: `plots for sale in Shamshabad, open plots in Shamshabad, HMDA plots, DTCP plots, villa plots Shamshabad, Shamshabad land rates`,
    ogImage: `https://www.shamshabadrealestate.in/grand-ville-thumbnail.webp`,
  });

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img loading="lazy"
            src="https://images.pexels.com/photos/2516858/pexels-photo-2516858.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Ventures"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald/95 to-emerald/60" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="eyebrow text-gold-light mb-3">Our Portfolio</p>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-ivory leading-tight max-w-3xl">
              Premium Ventures Across Shamshabad
            </h1>
            <div className="gold-divider mt-5" />
            <p className="mt-6 text-lg text-ivory/80 max-w-2xl leading-relaxed">
              Explore our {ventures.length} HMDA & DTCP approved residential
              plot ventures. Each layout offers clear titles, complete civic
              amenities and a location on Shamshabad's growth path.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Venture grid */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {ventures.map((v, i) => (
              <ScrollReveal key={v.slug} delay={(i % 3) * 100}>
                <VentureCard venture={v} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer Guide & Keyword Content */}
      <section className="py-16 lg:py-24 bg-white border-t border-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-emerald">
              Guide to Buying Open Plots for Sale in Shamshabad
            </h2>
            <div className="gold-divider mt-4" />
            <div className="mt-8 grid md:grid-cols-2 gap-8 text-ink-mid leading-relaxed">
              <div>
                <h3 className="font-serif text-xl font-bold text-emerald mb-2">
                  HMDA &amp; DTCP Approved Layouts
                </h3>
                <p className="text-sm">
                  Every venture in our portfolio carries verified <strong>HMDA</strong> or{' '}
                  <strong>DTCP</strong> layout approval with clear, marketable title deeds and
                  bank loan eligibility. Whether you are looking for ready-to-construct{' '}
                  <strong>open plots in Shamshabad</strong> or spacious{' '}
                  <strong>villa plots</strong> in gated communities, all layouts include
                  black-top internal roads, underground drainage, and compound wall security.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-emerald mb-2">
                  Plot Sizes &amp; Shamshabad Land Rates
                </h3>
                <p className="text-sm">
                  From compact residential plots starting at 150–240 sq. yds in{' '}
                  <Link to="/ventures/grand-ville" className="text-gold font-semibold hover:underline">
                    Grand Ville
                  </Link>{' '}
                  and{' '}
                  <Link to="/ventures/green-city" className="text-gold font-semibold hover:underline">
                    Green City
                  </Link>{' '}
                  to expansive 500 sq. yd. estate plots in{' '}
                  <Link to="/ventures/moghul-gardens" className="text-gold font-semibold hover:underline">
                    Moghul Gardens
                  </Link>
                  , Shamshabad land rates continue to appreciate due to proximity to Rajiv Gandhi
                  International Airport, ORR, and Pharma City. Explore our{' '}
                  <Link to="/services" className="text-gold font-semibold hover:underline">
                    end-to-end real estate services
                  </Link>{' '}
                  for legal checks and registration support.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-emerald leading-tight">
              Not Sure Which Venture Is Right for You?
            </h2>
            <p className="mt-5 text-ink-mid max-w-2xl mx-auto">
              Our team will help you compare locations, pricing and amenities
              based on your budget and goals. Schedule a free consultation today.
            </p>
            <Link to="/contact" className="mt-8 btn-primary inline-flex">
              Get Personalised Advice
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
