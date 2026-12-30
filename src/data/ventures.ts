export interface Venture {
  slug: string;
  name: string;
  location: string;
  approval: string;
  totalPlots: string;
  plotSizes: string;
  status: string;
  image: string;
  gallery: string[];
  tagline: string;
  about: string[];
  highlights: string[];
  amenities: string[];
  locationAdvantages: string[];
  relatedLinks?: { label: string; to: string }[];
  seoKeywords?: string;
}

export const ventures: Venture[] = [
  {
    slug: 'moghul-gardens',
    name: 'Moghul Gardens',
    location: 'Shamshabad, Hyderabad',
    approval: 'HMDA Approved',
    totalPlots: '2000 Plots',
    plotSizes: '500 sq. yds',
    status: 'Open for Booking',
    image: 'https://i.ibb.co/VcJvjkFc/mughal-garden.webp',
    gallery: [
      'https://i.ibb.co/VcJvjkFc/mughal-garden.webp',
      'https://i.ibb.co/xc4X079/mughal-garden-img-2.webp',
      'https://images.pexels.com/photos/16917117/pexels-photo-16917117.jpeg?auto=compress&cs=tinysrgb&h=650&w=94',
    ],
    tagline: 'A Mughal-inspired gated enclave of grand proportions',
    about: [
      'Moghul Gardens is a premium HMDA-approved residential plotted development in Shamshabad, designed around the timeless symmetry and grandeur of Mughal-era garden architecture. Tree-lined boulevards radiate from a central pavilion, creating a sense of arrival that few layouts in the corridor can match.',
      'Strategically located minutes from the Rajiv Gandhi International Airport and the Outer Ring Road, Moghul Gardens places residents at the heart of Shamshabad\'s fastest-appreciating zone while surrounding them with landscaped greenery and quiet, low-density living.',
    ],
    highlights: [
      'Mughal-garden inspired central landscape',
      'Only 120 plots — exclusive low-density living',
      '5 minutes from RGIA Airport',
      'Black-top internal roads with avenue plantations',
    ],
    amenities: [
      'Grand entrance arch with guardhouse',
      'Central Mughal-style pavilion garden',
      'Black-top roads with avenue plantations',
      'Underground drainage & water supply',
      'Water harvesting pits',
    ],
    locationAdvantages: [
      '5 min to Rajiv Gandhi International Airport',
      '8 min to Outer Ring Road (Shamshabad Junction)',
      '12 min to Amazon Fulfillment Centre',
      '15 min to Tukkuguda Industrial Park',
    ],
  },
  {
    slug: 'amity-park',
    name: 'Amity Park',
    location: 'Cherlaguda, Shamshabad',
    approval: 'DTCP Approved',
    totalPlots: '85 Plots',
    plotSizes: '133 - 267 sq. yds',
    status: 'Selling Fast',
    image: 'https://i.ibb.co/JFKcjdWv/amity-park-img.jpg',
    gallery: [
      'https://i.ibb.co/JFKcjdWv/amity-park-img.jpg',
      'https://i.ibb.co/kg3C206R/amity-park-2.jpg',
    ],
    tagline: 'A friendly neighbourhood built around green open spaces',
    about: [
      'Amity Park Shamshabad is a DTCP-approved residential layout in Cherlaguda, conceived as a friendly, family-oriented neighbourhood where over 40% of the area is dedicated to parks, walkways and green open space. The layout favours community living with central parks visible from every cluster.',
      'Positioned just off the Srisailam Highway, Amity Park Shamshabad plots for sale offer quick connectivity to the airport, the ORR and the expanding employment belt of South Hyderabad, making it an ideal choice for end-users and investors alike. Buyers comparing Grand Ville and Amity Park in Shamshabad can explore both HMDA and DTCP options across Gandiguda and Cherlaguda.',
    ],
    highlights: [
      '40% open space dedicated to parks',
      'Affordable entry point for first-time buyers',
      'Proximity to Srisailam Highway',
    ],
    amenities: [
      ' landscaped central park',
      'DTCP-approved layout with clear titles',
      'Black-top roads with footpaths',
      'Overhead water tank & underground drainage',
      'Street lighting',
      'Rainwater harvesting',
    ],
    locationAdvantages: [
      '10 min to RGIA Airport',
      '5 min to Srisailam Highway',
      '15 min to ORR Narkhuda exit',
      '20 min to Narkhuda bus depot',
    ],
    relatedLinks: [
      {
        label: 'Read our Amity Park Shamshabad 2027 Location & Buying Guide',
        to: '/blog/amity-park-shamshabad-plots-for-sale-location-and-details-2027',
      },
      {
        label: 'Compare with Grand Ville (Gandiguda, Shamshabad)',
        to: '/ventures/grand-ville',
      },
    ],
  },
  {
    slug: 'grand-ville',
    name: 'Grand Ville',
    location: 'Gandiguda, Shamshabad',
    approval: 'HMDA Approved',
    totalPlots: '150 Plots',
    plotSizes: '240 sq. yds onwards',
    status: 'Open for Booking',
    image: '/grand-ville-thumbnail.webp',
    gallery: [
      '/grand-ville-thumbnail.webp',
      '/grand-ville-gallery-1.webp',
      '/grand-ville-gallery-2.webp',
    ],
    tagline: 'Grand-scale living in the heart of the Shamshabad corridor',
    about: [
      'Grand Ville Shamshabad is an HMDA-approved premium plotted layout in Gandiguda, Shamshabad, offering generous plot sizes and grand infrastructure befitting its name. Wide 40-foot roads, a commanding entrance gateway and a sprawling central clubhouse make the Grand Ville layout a standout choice in Grand Ville real estate across the Shamshabad belt.',
      'With 150 plots laid out across a gently sloping terrain, the development enjoys natural elevation and excellent drainage. Presented by Shamshabad Real Estate, its location near Thondapalli, Shamshabad, and Maheshwaram places it equidistant from the airport and the upcoming Pharma City corridor. Homebuyers searching for Grand Ville Shamshabad or Maxima Grand Ville Shamshabad can review verified plot details, layout highlights, and Grand Ville Shamshabad photos right on this page.',
    ],
    highlights: [
      '40-foot wide internal roads',
      'Grand clubhouse with multipurpose hall',
      'Premium plot sizes up to 400 sq. yds',
      'Natural elevation with good drainage',
    ],
    amenities: [
      'Clubhouse with multipurpose hall',
      'Grand entrance gateway',
      '40-ft wide black-top roads',
      'Underground drainage & water lines',
      'Central landscaped park',
    ],
    locationAdvantages: [
      '12 min to RGIA Airport',
      '10 min to ORR Shamshabad exit',
      '15 min to Maheshwaram',
      '25 min to Pharma City (upcoming)',
    ],
    relatedLinks: [
      {
        label: 'Compare with Amity Park (Cherlaguda, Shamshabad)',
        to: '/ventures/amity-park',
      },
    ],
    seoKeywords:
      'Grand Ville, Grand Ville real estate, Grand Ville Shamshabad, Grand Ville layout, Thondapalli Grand Ville Shamshabad, Maxima Grand Ville Shamshabad, Grand Ville Shamshabad photos, HMDA Approved plots Shamshabad',
  },
  {
    slug: 'park-city',
    name: 'Park City',
    location: 'Shamshabad, Hyderabad',
    approval: 'HMDA Approved',
    totalPlots: 'Premium Plots',
    plotSizes: '150 - 400 sq. yds',
    status: 'Ready to Move',
    image: '/park-city-1.jpg',
    gallery: [
      '/park-city-1.jpg',
      '/park-city-2.jpg',
    ],
    tagline: 'An exclusive HMDA-approved premium layout in the heart of Shamshabad',
    about: [
      'Park City is a premium residential layout located in the prime Shamshabad sector, designed for modern homebuyers seeking both comfort and high return on investment.',
      'Fully equipped with underground cabling, water supply, and vast green spaces, this ready-to-move project offers a high-standard lifestyle just minutes away from RGIA and major IT corridors.',
    ],
    highlights: [
      'Premium HMDA-approved layout',
      'Ready to move with full infrastructure',
      'Vast green spaces and landscaped parks',
      'Excellent connectivity to ORR and RGIA',
    ],
    amenities: [
      'Underground electricity & drainage',
      '24/7 security with CCTV',
      'Black-top roads with LED streetlights',
      'Landscaped public parks',
      'Children\'s play area',
      'Overhead water tank',
      'Avenue plantation',
      'Rainwater harvesting pits',
    ],
    locationAdvantages: [
      '5 min to RGIA Airport',
      '2 min to Outer Ring Road (ORR)',
      '15 min to Financial District',
      'Close to major schools & hospitals',
    ],
  },
  {
    slug: 'north-east-fly-city',
    name: 'North East Fly City',
    location: 'Shamshabad',
    approval: 'HMDA Approved',
    totalPlots: '100 Plots',
    plotSizes: '150 - 250 sq. yds',
    status: 'Open for Booking',
    image: '/ne-fly-city-thumbnail.jpg',
    gallery: [
      '/ne-fly-city-thumbnail.jpg',
      '/ne-fly-city-gallery-1.jpg',
    ],
    tagline: 'A fly-and-live concept minutes from the airport',
    about: [
      'North East Fly City is an HMDA-approved gated layout in Shamshabad, built around a "fly-and-live" concept that caters to frequent travellers and airline professionals who want premium living within minutes of the airport. The layout features a boutique 100-plot design with aviation-themed landscaping.',
      'Located off the Airport Approach Road, North East Fly City offers the closest premium residential option to the RGIA terminal among all our ventures, while remaining connected to the ORR and the city\'s IT corridors via thePV Narasimha Rao Expressway.',
    ],
    highlights: [
      'Closest premium layout to the airport',
      'Boutique 100-plot exclusive community',
      'Aviation-themed central landscape',
      'Ideal for airline professionals & NRIs',
    ],
    amenities: [
      'Aviation-themed central park',
      'Gated security with CCTV',
      'Black-top roads with avenue planting',
      'Underground drainage & water supply',
      'Clubhouse with lounge',
      'Rainwater harvesting',
    ],
    locationAdvantages: [
      '3 min to RGIA Airport terminal',
      '5 min to Airport Approach Road',
      '10 min to ORR Shamshabad junction',
      '20 min to Financial District via ORR',
    ],
  },
  {
    slug: 'madhupala-estates',
    name: 'Madhupala Estates',
    location: 'Narkhuda, Shamshabad',
    approval: 'DTCP Approved',
    totalPlots: '75 Plots',
    plotSizes: '133 - 240 sq. yds',
    status: 'Selling Fast',
    image: '/madhupala-thumbnail.jpg',
    gallery: [
      '/madhupala-thumbnail.jpg',
      '/madhupala-gallery-1.jpg',
    ],
    tagline: 'A honeyed woodland retreat at the edge of the city',
    about: [
      'Madhupala Estates is a DTCP-approved boutique layout in Narkhuda, conceived as a woodland-inspired residential enclave. Mature trees are preserved wherever possible, and the landscaping favours flowering and fruit-bearing species to attract butterflies and birds.',
      'The 75-plot layout offers a quiet, nature-forward alternative to the dense developments elsewhere in the corridor, while still being within 15 minutes of the airport and the ORR. It is ideal for those who value privacy, greenery and a slower pace of living.',
    ],
    highlights: [
      'Woodland-inspired boutique layout',
      'Mature trees preserved in landscaping',
      'Only 75 plots — exclusive and quiet',
      'Flowering & fruit-bearing plantations',
    ],
    amenities: [
      'Woodland walking trails',
      'Butterfly garden',
      'DTCP-approved with clear titles',
      'Black-top roads',
      'Overhead water tank',
      'Underground drainage',
      'Gated entrance with security',
      'Children\'s natural play area',
      'Rainwater harvesting',
    ],
    locationAdvantages: [
      '15 min to RGIA Airport',
      '12 min to ORR',
      '10 min to Shamshabad town',
      '20 min to Maheshwaram',
    ],
  },
  {
    slug: 'rk-township',
    name: 'RK Township',
    location: 'Hayat Nagar, Shamshabad',
    approval: 'DTCP Approved',
    totalPlots: '180 Plots',
    plotSizes: '120 - 267 sq. yds',
    status: 'Open for Booking',
    image: '/rk-township-thumbnail.jpg',
    gallery: [
      '/rk-township-thumbnail.jpg',
      '/rk-township-2.jpg',
      '/rk-township-3.jpg',
    ],
    tagline: 'A value-driven township for smart investors',
    about: [
      'RK Township is a DTCP-approved residential layout in Hayat Nagar, offering one of the best value propositions in the Shamshabad corridor. With 180 plots priced for accessibility, it is designed for first-time buyers and long-term investors who want a foothold in South Hyderabad\'s growth story without a premium price tag.',
      'The layout sits between the Srisailam Highway and the Hayat Nagar lake belt, benefiting from both highway connectivity and the natural appreciation that lake-adjacent land tends to see as the corridor develops.',
    ],
    highlights: [
      'Best value pricing in our portfolio',
      '180-plot scale with full civic amenities',
      'Lake-belt adjacent location',
      'Ideal for first-time investors',
    ],
    amenities: [
      'Central park with seating',
      'Black-top roads with footpaths',
      'Overhead water tank',
      'Underground drainage',
      'Entrance arch with security',
      'Street lighting',
      'Avenue plantation',
      'Rainwater harvesting',
      'Open space for community use',
    ],
    locationAdvantages: [
      '20 min to RGIA Airport',
      '10 min to Srisailam Highway',
      '15 min to Hayat Nagar lake',
      '25 min to ORR',
    ],
  },
  {
    slug: 'sawera-mooncity',
    name: 'Sawera Mooncity',
    location: 'Makthaguda, Shamshabad',
    approval: 'DTCP Approved',
    totalPlots: '160 Plots',
    plotSizes: '133 - 300 sq. yds',
    status: 'New Launch',
    image: '/sawera-mooncity-1.jpg',
    gallery: [
      '/sawera-mooncity-1.jpg',
      '/sawera-mooncity-2.jpg',
    ],
    tagline: 'A new dawn of planned living on the Shamshabad periphery',
    about: [
      'Sawera Mooncity — "sawera" meaning dawn — is a DTCP-approved township marking a new era of planned, affordable living on the Shamshabad periphery. The 160-plot layout is organised around a central crescent park, with wide roads radiating outward to create a distinctive, easy-to-navigate street pattern.',
      'Located in Makthaguda along the developing Shamshabad–Shadnagar belt, Sawera Mooncity targets buyers who want HMDA-grade infrastructure at DTCP pricing. The layout is designed for quick appreciation as the Regional Ring Road and adjacent industrial parks come online.',
    ],
    highlights: [
      'Crescent-park centred layout design',
      '160 plots at accessible pricing',
      'On the Shamshabad–Shadnagar belt',
      'Designed for rapid appreciation',
    ],
    amenities: [
      'Central crescent park',
      'Black-top roads with markings',
      'Overhead water tank',
      'Underground drainage',
      'Designer entrance gate',
      'Street lighting',
      'Avenue plantation',
      'Rainwater harvesting',
      'Community open space',
    ],
    locationAdvantages: [
      '25 min to RGIA Airport',
      '8 min to Shadnagar Highway',
      '30 min to ORR',
      '15 min to upcoming industrial park',
    ],
  },
  {
    slug: 'green-city',
    name: 'Green City Paradise',
    location: 'Gandiguda, Shamshabad',
    approval: 'Clear Title Layout',
    totalPlots: '220 Plots',
    plotSizes: '150 - 350 sq. yds',
    status: 'Open for Booking',
    image: '/green-city-1.jpg',
    gallery: [
      '/green-city-1.jpg',
      '/green-city-2.jpg',
    ],
    tagline: 'A sustainable, eco-conscious gated community',
    about: [
      'Green City Paradise is an eco-conscious gated residential community in Gandiguda, Shamshabad, built around sustainability principles that go beyond conventional layouts. Solar street lighting, rainwater harvesting at scale, organic waste composting and extensive native-plant landscaping make it one of the greenest developments in the Shamshabad corridor.',
      'With 220 plots spread across a well-planned grid, Green City Paradise — widely searched as Green City Shamshabad, Green City Mega Township Shamshabad, Gandiguda Shamshabad Green City Mega Township, and Green City Mega Township Gandiguda Shamshabad — offers a balance of scale and greenery. Its location in Gandiguda near the ORR Shamshabad exit provides fast access to the airport, Financial District and the IT corridor while keeping residents in a green, low-emission environment.',
    ],
    highlights: [
      'Eco-conscious, sustainability-first design',
      'Solar street lighting & rainwater harvesting at scale',
      'Native-plant landscaping throughout',
      '220-plot gated residential layout',
    ],
    amenities: [
      'Rainwater harvesting pits at every block',
      'Organic waste composting station',
      'Native-plant central park',
      'Black-top roads with footpaths',
      'Underground drainage & water supply',
      'Children\'s eco-play area',
      'EV charging provision at entrance',
    ],
    locationAdvantages: [
      '15 min to RGIA Airport',
      '10 min to ORR Shamshabad exit',
      '15 min to Financial District via ORR',
      '20 min to Tukkuguda',
    ],
    seoKeywords:
      'Green City Paradise, Green City Shamshabad, Green City Mega Township Shamshabad, Gandiguda Shamshabad Green City Mega Township, Green City Mega Township Gandiguda Shamshabad, Green City Paradise Gandiguda, Green City plots',
  },
  {
    slug: 'gpr-millinium-medows',
    name: 'GPR Millinium Medows',
    location: 'Narkhuda, Shamshabad',
    approval: 'DTCP Approved',
    totalPlots: '90 Plots',
    plotSizes: '150 - 300 sq. yds',
    status: 'Selling Fast',
    image: '/gpr-millennium-1.jpg',
    gallery: [
      '/gpr-millennium-1.jpg',
      '/gpr-millennium-2.jpg',
    ],
    tagline: 'Meadow-inspired living in the heart of Narkhuda',
    about: [
      'GPR Millinium Medows (also searched as GPR Millennium Meadows) is a DTCP-approved boutique layout in Narkhuda, inspired by open meadow landscapes. The 90-plot development features wide, grassy setbacks, a central meadow park and meandering walking paths that give the community an open, breathable feel uncommon in the corridor.',
      'Located in the heart of Narkhuda — one of South Hyderabad\'s most actively traded real estate markets — GPR Millinium Medows sits close to the proposed Metro extension, existing bus depot and the Srisailam Highway, offering both lifestyle and investment merit.',
    ],
    highlights: [
      'Meadow-inspired open landscaping',
      'Boutique 90-plot exclusive community',
      'In the heart of Narkhuda market',
      'Close to proposed Metro extension',
    ],
    amenities: [
      'Central meadow park with walking paths',
      'Wide grassy setbacks on every street',
      'Black-top roads with footpaths',
      'Overhead water tank',
      'Underground drainage',
      'Gated entrance with security',
      'Avenue plantation',
      'Rainwater harvesting',
    ],
    locationAdvantages: [
      '15 min to RGIA Airport',
      '5 min to Narkhuda bus depot',
      '10 min to Srisailam Highway',
      'Walk to proposed Metro station site',
    ],
  },
  {
    slug: 'indica-homes',
    name: 'Indica Homes',
    location: 'Narkhuda, Shamshabad',
    approval: 'HMDA Approved',
    totalPlots: '110 Plots',
    plotSizes: '133 - 267 sq. yds',
    status: 'Open for Booking',
    image: '/indica-homes-1.jpg',
    gallery: [
      '/indica-homes-1.jpg',
      '/indica-homes-2.jpg',
    ],
    tagline: 'Modern, ready-to-build homes in a well-connected hub',
    about: [
      'Indica Homes is an HMDA-approved residential layout in Narkhuda, designed for buyers who want to build and move in quickly. The 110-plot development features fully-laid infrastructure — roads, drainage, water and street lighting — so plots are ready for construction from day one.',
      'Narkhuda is emerging as a primary residential hub of the Shamshabad belt, with schools, hospitals, retail and the existing bus depot all within a short radius. Indica Homes sits at the centre of this hub, offering both convenience and strong rental demand potential.',
    ],
    highlights: [
      'Ready-to-build with full infrastructure',
      'In the heart of Narkhuda hub',
      'Strong rental demand potential',
      'Walk to schools, hospitals & retail',
    ],
    amenities: [
      'Fully-laid roads, drainage & water',
      'Central landscaped park',
      'Gated entrance with security cabin',
      'Black-top roads with markings',
      'Underground drainage & water supply',
      'Compound wall with gates',
      'Avenue plantation',
      'Rainwater harvesting',
    ],
    locationAdvantages: [
      '12 min to RGIA Airport',
      '5 min to Narkhuda bus depot',
      '10 min to ORR Narkhuda exit',
      'Walk to schools & hospitals',
    ],
  },
];

export const getVentureBySlug = (slug: string): Venture | undefined =>
  ventures.find((v) => v.slug === slug);
