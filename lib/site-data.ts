export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface StatMetric {
  id: string;
  value: string;
  label: string;
}

export interface AboutFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'valuation' | 'management' | 'investment';
}

export interface ProjectResidence {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  sqft: string;
  bedrooms: number;
  levels: string;
  planCode: 'solar-villa' | 'skyline-pavilion' | 'courtyard-house' | 'terrace-loft';
}

export interface PropertyFloorPlan {
  level: string;
  planCode: ProjectResidence['planCode'];
  sqft: string;
  summary: string;
  floorPlanImage?: string;
}

export interface PropertyReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PropertyGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export type SocialIconName = 'facebook' | 'twitter' | 'instagram' | 'youtube' | 'linkedin' | 'globe';

export interface BrandSocialLink {
  id: string;
  label: string;
  icon: SocialIconName;
  url: string;
}

export interface PropertyListing {
  id: string;
  code: string;
  category: string;
  propertyType?: string;
  title: string;
  description: string;
  aboutParagraphs: string[];
  price: number;
  purpose: 'For Sale' | 'For Rent' | 'Sold';
  rating: number;
  rooms: number;
  beds: number;
  baths: number;
  sqft: number;
  parking: boolean;
  elevator: boolean;
  wifi: boolean;
  location: string;
  coordinatesLabel: string;
  neighborhoodLabel: string;
  image: string;
  imageAlt: string;
  gallery: PropertyGalleryItem[];
  agentName: string;
  agentAvatar: string;
  agentTenure: string;
  agentEmail: string;
  highlights: string[];
  amenitiesChecklist: string[];
  floorPlans: PropertyFloorPlan[];
  reviews: PropertyReview[];
  createdAt: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'rooftop' | 'pool' | 'pet' | 'playground' | 'parking' | 'fitness';
  hoverImage: string;
  imagePosition?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
  socials: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
    youtube: string;
  };
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  rating: number;
  clientName: string;
  clientRole: string;
  avatar: string;
  primaryImage: string;
  secondaryImage: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  contentHtml?: string;
  subHeading: string;
  fullContent: string[];
  quote: {
    text: string;
    author: string;
  };
  secondaryHeading: string;
  secondaryIntro: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  takeaways: string[];
  tags: string[];
  galleryImages?: { src: string; alt: string }[];
  author: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
    description: string;
    address: string;
    phones: string[];
    emails: string[];
    socials: BrandSocialLink[];
  };
  heroSlides: HeroSlide[];
  stats: StatMetric[];
  about: {
    heading: string;
    subheading: string;
    statement: string;
    leftImage: string;
    rightImage: string;
    badgeAvatar: string;
    features: AboutFeature[];
  };
  projectsSection: {
    heading: string;
    backgroundImage: string;
    items: ProjectResidence[];
  };
  properties: PropertyListing[];
  amenities: AmenityItem[];
  modernApartment: {
    heading: string;
    description: string;
    image: string;
    ceoName: string;
    ceoRole: string;
    ceoAvatar: string;
  };
  team: TeamMember[];
  consulting: {
    heading: string;
    description: string;
    image: string;
  };
  testimonials: ClientTestimonial[];
  mobileApp: {
    heading: string;
    description: string;
    backgroundImage: string;
  };
  blogs: BlogPost[];
  aboutPage: {
    heroTitle: string;
    heroImage: string;
    visionMission: {
      heading: string;
      topParagraphs: string[];
      bottomParagraphs: string[];
      topImage: string;
      topImageAlt: string;
      bottomImage: string;
      bottomImageAlt: string;
    };
    whyChooseUs: {
      heading: string;
      subheading: string;
      galleryImages: { src: string; alt: string }[];
    };
    partners: { id: string; title: string; subtitle: string; icon: 'building' | 'building2' | 'home' | 'landmark' | 'castle' | 'compass' }[];
  };
  contactPage: {
    heroTitle: string;
    heroImage: string;
    eyebrow: string;
    heading: string;
    cards: {
      id: string;
      title: string;
      iconName: 'address' | 'phone' | 'email';
      lines: { label: string; href?: string }[];
    }[];
    visitSection: {
      formHeading: string;
      backgroundImage: string;
      backgroundImageAlt: string;
      serviceOptions: string[];
      mapLocation: {
        name: string;
        address: string;
        rating: number;
        reviewCount: string;
        coordinatesLabel: string;
        landmarks: { id: string; label: string; x: number; y: number }[];
      };
    };
  };
}

export const SITE_CONTENT: SiteContent = {
  brand: {
    name: 'REALAR',
    tagline: 'LIVING SOLUTIONS',
    description:
      'Architectural residences, private estates, and tailored advisory built around lasting craftsmanship and quiet modern comfort.',
    address: '789 Inner Lane, Holy Park, California, USA',
    phones: ['+01 234 567 890', '+09 876 543 210'],
    emails: ['mailinfo00@realar.com', 'support24@realar.com'],
    socials: [
      { id: 'soc-fb', label: 'Facebook', icon: 'facebook', url: 'https://facebook.com' },
      { id: 'soc-tw', label: 'Twitter', icon: 'twitter', url: 'https://twitter.com' },
      { id: 'soc-yt', label: 'YouTube', icon: 'youtube', url: 'https://youtube.com' },
      { id: 'soc-ig', label: 'Instagram', icon: 'instagram', url: 'https://instagram.com' },
    ],
  },
  heroSlides: [
    {
      id: 'hero-1',
      headline: 'Discover Your Flexible Living House',
      subtitle:
        'Bringing together a team with passion, dedication, and resources to help our clients reach their buying and selling goals. We are with you every step of the way.',
      ctaLabel: 'Explore Properties',
      image: '/images/hero_modern_villa_1796794162444.jpg',
      imageAlt: 'Contemporary glass and concrete villa overlooking an infinity pool at golden hour',
    },
    {
      id: 'hero-2',
      headline: 'Elevate Lifestyle Luxury Meets Comfort',
      subtitle:
        'Solar-integrated residences engineered with natural stone, expansive glass walls, and serene private terraces tailored for effortless daily living.',
      ctaLabel: 'Explore Properties',
      image: '/images/eco_solar_residence_1796794161626.jpg',
      imageAlt: 'Modern eco-luxury residence with integrated solar roof and manicured gardens',
    },
    {
      id: 'hero-3',
      headline: 'Sanctuaries Crafted With Light And Stone',
      subtitle:
        'Every Realar residence balances architectural precision with warm travertine, timber joinery, and panoramic indoor-outdoor living.',
      ctaLabel: 'Explore Properties',
      image: '/images/luxury_living_interior_1796794162387.jpg',
      imageAlt: 'Sunlit double-height travertine living room opening onto a terrace pool',
    },
  ],
  stats: [
    { id: 'stat-1', value: '850+', label: 'ELEGANT APARTMENTS' },
    { id: 'stat-2', value: '950+', label: 'LUXURY HOUSES' },
    { id: 'stat-3', value: '18K+', label: 'SATISFIED GUESTS' },
    { id: 'stat-4', value: '2K+', label: 'HAPPY OWNERS' },
  ],
  about: {
    heading: 'About Us',
    subheading:
      'We are a real estate firm with over 20 years of expertise, and our main goal is to provide amazing locations to our partners.',
    statement:
      'All-inclusive real estate services to facilitate the easy and confident purchase, sale, and management of your properties.',
    leftImage: '/images/hero_modern_villa_1796794162444.jpg',
    rightImage: '/images/eco_solar_residence_1796794161626.jpg',
    badgeAvatar: '/images/team_michel_smith_1796794164440.jpg',
    features: [
      {
        id: 'feat-valuation',
        title: 'Property Valuation',
        description:
          'Comprehensive market benchmarking and architectural appraisals that establish transparent, confident pricing for every asset.',
        iconName: 'valuation',
      },
      {
        id: 'feat-management',
        title: 'Property Management',
        description:
          'Dedicated estate stewardship covering preventative maintenance, concierge tenant relations, and quarterly yield optimization.',
        iconName: 'management',
      },
      {
        id: 'feat-investment',
        title: 'Invest Opportunities',
        description:
          'Curated access to high-appreciation residential developments and off-market coastal residences with long-term value.',
        iconName: 'investment',
      },
    ],
  },
  projectsSection: {
    heading: 'Discover Modern Living At Realar Residence.',
    backgroundImage: '/images/hero_modern_villa_1796794162444.jpg',
    items: [
      {
        id: 'proj-01',
        number: '01',
        title: 'Solar Courtyard Residence',
        description:
          'Residence takes advantage of abundant sunlight by incorporating integrated solar panels and passive cross-ventilation into its architecture.',
        image: '/images/luxury_living_interior_1796794162387.jpg',
        imageAlt: 'Double-height travertine living room with floating oak staircase',
        sqft: '3,420 sq ft',
        bedrooms: 4,
        levels: '2 Levels + Roof Deck',
        planCode: 'solar-villa',
      },
      {
        id: 'proj-02',
        number: '02',
        title: 'Nordic Gable Pavilion',
        description:
          'Clean limestone volumes and warm cedar soffits open directly onto private reflection pools and sheltered dining lawns.',
        image: '/images/eco_solar_residence_1796794161626.jpg',
        imageAlt: 'Modern stone and timber residence with pitched solar roof',
        sqft: '4,180 sq ft',
        bedrooms: 5,
        levels: '2 Levels + Courtyard',
        planCode: 'skyline-pavilion',
      },
      {
        id: 'proj-03',
        number: '03',
        title: 'Coastal Horizon Villa',
        description:
          'Cantilevered concrete terraces frame ocean horizons while floor-to-ceiling glazing merges the twilight lounge with the infinity pool.',
        image: '/images/hero_modern_villa_1796794162444.jpg',
        imageAlt: 'Cantilevered cliffside villa with glowing interior and infinity pool',
        sqft: '5,120 sq ft',
        bedrooms: 5,
        levels: '3 Levels + Infinity Pool',
        planCode: 'courtyard-house',
      },
      {
        id: 'proj-04',
        number: '04',
        title: 'Parkside Penthouse Loft',
        description:
          'Private elevator entry opens to gallery-grade travertine walls, bespoke brass fixtures, and a landscaped sky garden.',
        image: '/images/luxury_living_interior_1796794162387.jpg',
        imageAlt: 'Penthouse living sanctuary overlooking lush rooftop terrace',
        sqft: '2,890 sq ft',
        bedrooms: 3,
        levels: 'Full-Floor Sky Residence',
        planCode: 'terrace-loft',
      },
    ],
  },
  properties: [
    {
      id: 'prop-2056',
      code: 'ID-2056',
      category: 'Resort',
      title: 'Alpina House',
      description:
        'Panoramic hillside villa crafted in architectural concrete, warm cedar, and frameless glass with heated infinity lap pool.',
      aboutParagraphs: [
        'Positioned along a sun-drenched ridge in Carmel Highlands, Alpina House balances monolithic board-formed concrete with hand-oiled western red cedar soffits and triple-glazed coastal glass walls.',
        'Every principal volume opens directly onto heated limestone terraces and an infinity lap pool oriented toward evening coastal horizons, complete with concealed solar storage and radiant hydronic comfort.',
      ],
      price: 1850000,
      purpose: 'For Sale',
      rating: 4.9,
      rooms: 8,
      beds: 4,
      baths: 3,
      sqft: 2850,
      parking: true,
      elevator: true,
      wifi: true,
      location: 'Carmel Highlands, California',
      coordinatesLabel: '36.5052° N, 121.9388° W',
      neighborhoodLabel: 'Yankee Point Ridge · 6 min to Carmel Beach',
      image: '/images/hero_modern_villa_1796794162444.jpg',
      imageAlt: 'Alpina House twilight architectural exterior',
      gallery: [
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Alpina House cantilevered twilight exterior and infinity pool',
          caption: 'Twilight Exterior & Infinity Pool',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Alpina House double-height travertine living gallery',
          caption: 'Double-Height Travertine Salon',
        },
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Alpina House landscaped garden approach and solar roof deck',
          caption: 'Garden Approach & Solar Wing',
        },
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Evening outdoor stone patio and cantilevered viewing terrace',
          caption: 'Coastal Viewing Terrace',
        },
      ],
      agentName: 'Janny Mari',
      agentAvatar: '/images/team_janny_mari_1796794163720.jpg',
      agentTenure: 'Member since 2021',
      agentEmail: 'janny@realar.com',
      highlights: ['Solar-ready roof array', 'Heated infinity pool', '2-car enclosed gallery garage'],
      amenitiesChecklist: [
        'Landscaping',
        'Infinity Pool',
        'Tennis Courts',
        'Window Coverings',
        'Outdoor Kitchen',
        'Fireplace',
        'Fiber Internet',
        'Washer & Dryer',
      ],
      floorPlans: [
        {
          level: 'First Floor',
          planCode: 'solar-villa',
          sqft: '1,620 sq ft',
          summary:
            'Expansive open-plan entertaining salon, sculptural white oak dining island, pantry scullery, guest bedroom suite, and direct pool loggia access.',
        },
        {
          level: 'Second Floor',
          planCode: 'skyline-pavilion',
          sqft: '880 sq ft',
          summary:
            'Primary ocean-facing suite with travertine soaking bath, private dressing gallery, acoustic study, and dual cedar-lined balconies.',
        },
        {
          level: 'Third Floor',
          planCode: 'courtyard-house',
          sqft: '350 sq ft',
          summary:
            'Clerestory loft library and wellness lounge overlooking the Carmel cypress canopy and Pacific horizon.',
        },
        {
          level: 'Top Garden',
          planCode: 'terrace-loft',
          sqft: '640 sq ft',
          summary:
            'Drought-tolerant coastal botanical roof deck featuring shaded fire lounge seating and concealed rooftop solar tiles.',
        },
      ],
      reviews: [
        {
          id: 'rev-2056-1',
          author: 'Marcus Sterling',
          rating: 5,
          date: 'October 14, 2024',
          comment:
            'Exceptional natural daylighting and acoustic hush inside the living gallery despite breezy ridge afternoons.',
        },
        {
          id: 'rev-2056-2',
          author: 'Amara Chen',
          rating: 5,
          date: 'August 22, 2024',
          comment:
            'Seamless transition between the island kitchen and infinity terrace makes hosting effortless.',
        },
      ],
      createdAt: '2026-12-08',
    },
    {
      id: 'prop-2114',
      code: 'ID-2114',
      category: 'Apartment',
      title: 'Apartments Auckland',
      description:
        'Sun-drenched corner residence featuring travertine fireplace, custom white oak cabinetry, and landscaped rooftop terrace access.',
      aboutParagraphs: [
        'Elevated above a quiet tree-lined boulevard in Pacific Heights, Apartments Auckland pairs timeless masonry proportion with tailored minimalist interiors engineered for urban tranquility.',
        'Direct elevator access opens onto wide gallery corridors lined in honed travertine, acoustic white oak millwork, and private dual-aspect loggias overlooking planted courtyards.',
      ],
      price: 1290000,
      purpose: 'For Sale',
      rating: 5.0,
      rooms: 7,
      beds: 5,
      baths: 3,
      sqft: 2420,
      parking: true,
      elevator: true,
      wifi: true,
      location: 'Pacific Heights, San Francisco',
      coordinatesLabel: '37.7925° N, 122.4382° W',
      neighborhoodLabel: 'Alta Plaza Terrace · Walkable Dining District',
      image: '/images/eco_solar_residence_1796794161626.jpg',
      imageAlt: 'Apartments Auckland sunlit stone facade and lawn',
      gallery: [
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Apartments Auckland sunlit courtyard and stone facade',
          caption: 'Courtyard Residence Facade',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Custom oak staircase and sunlit travertine lounge',
          caption: 'Sunlit Main Living Room',
        },
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Evening reflection court and lounge windows',
          caption: 'Evening Terrace View',
        },
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Landscaped garden lawn and architectural entry',
          caption: 'Private Entry Lawn',
        },
      ],
      agentName: 'Michel Smith',
      agentAvatar: '/images/team_michel_smith_1796794164440.jpg',
      agentTenure: 'Member since 2019',
      agentEmail: 'michel@realar.com',
      highlights: ['Private elevator vestibule', 'Acoustic triple glazing', 'Rooftop garden lounge'],
      amenitiesChecklist: [
        'Landscaping',
        'Fitness Center',
        'Rooftop Lounge',
        'Window Coverings',
        'Private Storage',
        'Fireplace',
        'Fiber Internet',
        'Washer & Dryer',
      ],
      floorPlans: [
        {
          level: 'First Floor',
          planCode: 'skyline-pavilion',
          sqft: '1,340 sq ft',
          summary:
            'Private elevator foyer opening to corner dining room, travertine hearth salon, and courtyard kitchen.',
        },
        {
          level: 'Second Floor',
          planCode: 'courtyard-house',
          sqft: '1,080 sq ft',
          summary:
            'Quiet upper bedroom wing with dual primary suites, limestone baths, and linen laundry vestibule.',
        },
        {
          level: 'Top Garden',
          planCode: 'terrace-loft',
          sqft: '520 sq ft',
          summary:
            'Shared landscaped sky terrace with sheltered cedar pergola and neighborhood views.',
        },
      ],
      reviews: [
        {
          id: 'rev-2114-1',
          author: 'Brooklyn Simmons',
          rating: 5,
          date: 'November 02, 2024',
          comment:
            'Acoustic glazing completely isolates street noise while letting afternoon bay light pour across the oak floors.',
        },
      ],
      createdAt: '2026-12-06',
    },
    {
      id: 'prop-81',
      code: 'ID-81',
      category: 'Apartment',
      title: 'Holiday Luxury House',
      description:
        'Double-height sanctuary designed for effortless entertaining with sculptural lighting, floating oak stair, and terrace pool.',
      aboutParagraphs: [
        'Inspired by warm Mediterranean minimalism in Santa Barbara, Holiday Luxury House organizes everyday living around a double-height travertine salon that flows outdoors through motorized pocket glass.',
        'Custom white oak ceiling baffles soften acoustics while solar-powered radiant systems maintain effortless year-round comfort across indoor lounges and shaded outdoor loggias.',
      ],
      price: 1640000,
      purpose: 'For Sale',
      rating: 5.0,
      rooms: 7,
      beds: 4,
      baths: 3,
      sqft: 2640,
      parking: true,
      elevator: false,
      wifi: true,
      location: 'Santa Barbara, California',
      coordinatesLabel: '34.4208° N, 119.6982° W',
      neighborhoodLabel: 'Montecito Border · Mountain & Coast Views',
      image: '/images/luxury_living_interior_1796794162387.jpg',
      imageAlt: 'Holiday Luxury House interior living room and pool terrace',
      gallery: [
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Double-height travertine salon opening onto terrace lap pool',
          caption: 'Double-Height Salon & Pool',
        },
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Evening exterior illuminated concrete and glass terrace',
          caption: 'Twilight Exterior Facade',
        },
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Integrated solar gable wing and manicured lawn',
          caption: 'Solar Roof & Lawn Court',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Floating oak staircase and limestone architectural wall',
          caption: 'Oak Staircase Gallery',
        },
      ],
      agentName: 'Sara Prova',
      agentAvatar: '/images/team_sara_prova_1796794163499.jpg',
      agentTenure: 'Member since 2020',
      agentEmail: 'sara@realar.com',
      highlights: ['Travertine feature wall', 'Chef island kitchen', 'Outdoor cedar shower'],
      amenitiesChecklist: [
        'Landscaping',
        'Lap Pool',
        'Outdoor Shower',
        'Window Coverings',
        'Outdoor Kitchen',
        'Fireplace',
        'Fiber Internet',
        'Washer & Dryer',
      ],
      floorPlans: [
        {
          level: 'First Floor',
          planCode: 'courtyard-house',
          sqft: '1,680 sq ft',
          summary:
            'Grand central salon, floating stair vestibule, chef stone island, and seamless plunge-pool dining patio.',
        },
        {
          level: 'Second Floor',
          planCode: 'solar-villa',
          sqft: '960 sq ft',
          summary:
            'Elevated bridge landing connecting primary suite with vaulted cedar ceiling and two sunlit guest rooms.',
        },
        {
          level: 'Top Garden',
          planCode: 'terrace-loft',
          sqft: '480 sq ft',
          summary:
            'Intimate sunset sky garden overlooking Santa Ynez foothill ridgelines.',
        },
      ],
      reviews: [
        {
          id: 'rev-81-1',
          author: 'Ralph Edwards',
          rating: 5,
          date: 'September 18, 2024',
          comment:
            'Every finish feels bespoke—the travertine staircase and terrace pool threshold are architectural highlights.',
        },
      ],
      createdAt: '2026-12-04',
    },
    {
      id: 'prop-79',
      code: 'ID-79',
      category: 'Resort',
      title: 'Toronto Townhouse',
      description:
        'Multi-level contemporary townhouse combining quiet acoustic privacy, smart climate zoning, and private landscaped garden court.',
      aboutParagraphs: [
        'Tucked inside Yorkville Terrace, Toronto Townhouse delivers serene four-season architectural living with deeply insulated limestone walls, private hydraulic lift access, and heated stone entry aprons.',
        'Natural daylight pours down a central stair skylight into the library, chef kitchen, and secluded cedar-fenced courtyard garden.',
      ],
      price: 1120000,
      purpose: 'For Rent',
      rating: 4.8,
      rooms: 8,
      beds: 5,
      baths: 4,
      sqft: 2210,
      parking: true,
      elevator: true,
      wifi: true,
      location: 'Yorkville Terrace, Toronto',
      coordinatesLabel: '43.6709° N, 79.3933° W',
      neighborhoodLabel: 'Yorkville Heritage Enclave · Private Mews',
      image: '/images/eco_solar_residence_1796794161626.jpg',
      imageAlt: 'Toronto Townhouse exterior and private garden terrace',
      gallery: [
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Toronto Townhouse gabled timber and stone exterior',
          caption: 'Yorkville Exterior & Lawn',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Bright interior salon and floating oak stair treads',
          caption: 'Main Living Gallery',
        },
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Illuminated twilight terrace lounge',
          caption: 'Evening Garden Lounge',
        },
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Solar shingle roof and stone masonry gable',
          caption: 'Masonry & Solar Roof',
        },
      ],
      agentName: 'Janny Mari',
      agentAvatar: '/images/team_janny_mari_1796794163720.jpg',
      agentTenure: 'Member since 2021',
      agentEmail: 'janny@realar.com',
      highlights: ['Radiant hydronic flooring', 'Smart solar battery wall', 'Private guest suite'],
      amenitiesChecklist: [
        'Landscaping',
        'Basketball Court',
        'Tennis Courts',
        'Window Coverings',
        'Outdoor Kitchen',
        'Fireplace',
        'Fiber Internet',
        'Washer & Dryer',
      ],
      floorPlans: [
        {
          level: 'First Floor',
          planCode: 'solar-villa',
          sqft: '920 sq ft',
          summary:
            'Heated limestone gallery hall, powder room, chef kitchen, and direct garden court seating.',
        },
        {
          level: 'Second Floor',
          planCode: 'skyline-pavilion',
          sqft: '760 sq ft',
          summary:
            'Full-floor formal living salon with architectural fireplace and two serene guest suites.',
        },
        {
          level: 'Third Floor',
          planCode: 'courtyard-house',
          sqft: '530 sq ft',
          summary:
            'Primary retreat featuring skylit soaking bath, walk-in walnut dressing room, and private study.',
        },
      ],
      reviews: [
        {
          id: 'rev-79-1',
          author: 'Elena Vance',
          rating: 5,
          date: 'July 09, 2024',
          comment:
            'Radiant heated limestone floors and quiet mews access make winter living feel remarkably calm.',
        },
      ],
      createdAt: '2026-12-02',
    },
    {
      id: 'prop-64',
      code: 'ID-64',
      category: 'Penthouse',
      title: 'Crestline Sky Villa',
      description:
        'Top-floor residence with wraparound glass promenade and private plunge terrace.',
      aboutParagraphs: [
        'Commanding 360-degree canyon-to-coast views in Beverly Crest, Crestline Sky Villa spans an entire summit plateau with wraparound frameless glass and cantilevered concrete sun decks.',
        'Dedicated private arrival elevator, climate-controlled wine vault, and solar microgrid autonomy combine hotel-grade privacy with effortless architectural poise.',
      ],
      price: 2350000,
      purpose: 'For Sale',
      rating: 5.0,
      rooms: 9,
      beds: 4,
      baths: 4,
      sqft: 3400,
      parking: true,
      elevator: true,
      wifi: true,
      location: 'Beverly Crest, California',
      coordinatesLabel: '34.1030° N, 118.4258° W',
      neighborhoodLabel: 'Mulholland Scenic Promontory · Gated Enclave',
      image: '/images/hero_modern_villa_1796794162444.jpg',
      imageAlt: 'Crestline Sky Villa architectural view',
      gallery: [
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Crestline Sky Villa sunset facade and cantilevered deck',
          caption: 'Summit Sunset Facade',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Panoramic penthouse salon and terrace pool',
          caption: 'Panoramic Salon & Terrace',
        },
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Private wellness garden pavilion',
          caption: 'Wellness Pavilion Courtyard',
        },
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Heated infinity deck at dusk',
          caption: 'Infinity Pool Promenade',
        },
      ],
      agentName: 'Michel Smith',
      agentAvatar: '/images/team_michel_smith_1796794164440.jpg',
      agentTenure: 'Member since 2019',
      agentEmail: 'michel@realar.com',
      highlights: ['360-degree terrace', 'Wine tasting cellar', 'Private wellness suite'],
      amenitiesChecklist: [
        'Landscaping',
        'Private Plunge Pool',
        'Wellness Spa',
        'Window Coverings',
        'Outdoor Kitchen',
        'Fireplace',
        'Fiber Internet',
        'Washer & Dryer',
      ],
      floorPlans: [
        {
          level: 'First Floor',
          planCode: 'terrace-loft',
          sqft: '1,950 sq ft',
          summary:
            'Gallery foyer, wine tasting vault, double living salon, and cantilevered outdoor dining pergola.',
        },
        {
          level: 'Second Floor',
          planCode: 'solar-villa',
          sqft: '1,450 sq ft',
          summary:
            'Owner sanctuary with steam wellness bath, sunrise study, and wraparound viewing balcony.',
        },
        {
          level: 'Top Garden',
          planCode: 'courtyard-house',
          sqft: '780 sq ft',
          summary:
            'Elevated stargazing deck with sunken hearth and native succulent border plantings.',
        },
      ],
      reviews: [
        {
          id: 'rev-64-1',
          author: 'Marcus Sterling',
          rating: 5,
          date: 'November 28, 2024',
          comment:
            'Unrivaled twilight sightlines and whisper-quiet environmental engineering throughout every level.',
        },
      ],
      createdAt: '2026-11-28',
    },
  ],
  amenities: [
    {
      id: 'am-1',
      title: 'Rooftop Garden',
      subtitle: 'Botanical sky terraces & sunset seating',
      iconName: 'rooftop',
      hoverImage: '/images/luxury_living_interior_1796794162387.jpg',
      imagePosition: 'object-center',
    },
    {
      id: 'am-2',
      title: 'Indoor Pool',
      subtitle: 'Heated mineral lap pool year-round',
      iconName: 'pool',
      hoverImage: '/images/hero_modern_villa_1796794162444.jpg',
      imagePosition: 'object-bottom',
    },
    {
      id: 'am-3',
      title: 'Pet Friendly',
      subtitle: 'Landscaped grooming & agility lawns',
      iconName: 'pet',
      hoverImage: '/images/eco_solar_residence_1796794161626.jpg',
      imagePosition: 'object-bottom',
    },
    {
      id: 'am-4',
      title: 'Playground',
      subtitle: 'Shaded timber recreation courts',
      iconName: 'playground',
      hoverImage: '/images/eco_solar_residence_1796794161626.jpg',
      imagePosition: 'object-left',
    },
    {
      id: 'am-5',
      title: 'Car Parking',
      subtitle: 'Private EV-ready enclosed bays',
      iconName: 'parking',
      hoverImage: '/images/hero_modern_villa_1796794162444.jpg',
      imagePosition: 'object-left',
    },
    {
      id: 'am-6',
      title: 'Fitness Center',
      subtitle: 'Natural-lit movement & recovery studio',
      iconName: 'fitness',
      hoverImage: '/images/luxury_living_interior_1796794162387.jpg',
      imagePosition: 'object-right',
    },
  ],
  modernApartment: {
    heading: 'Take A Look At Our Modern Apartment',
    description:
      'We are a real estate firm with over 20 years of expertise, and our main goal is to provide remarkable architectural residences to our partners and clients. Within the luxury market, our advisory crafts tailored private tours and acquisition strategies.',
    image: '/images/hero_modern_villa_1796794162444.jpg',
    ceoName: 'Basila Smith',
    ceoRole: 'CEO of Realar',
    ceoAvatar: '/images/team_michel_smith_1796794164440.jpg',
  },
  team: [
    {
      id: 'team-1',
      name: 'Janny Mari',
      role: 'Property Expert',
      phone: '+01 234 567 891',
      email: 'janny@realar.com',
      image: '/images/team_janny_mari_1796794163720.jpg',
      socials: {
        facebook: '#contact',
        twitter: '#contact',
        linkedin: '#contact',
        instagram: '#contact',
        youtube: '#contact',
      },
    },
    {
      id: 'team-2',
      name: 'Michel Smith',
      role: 'Property Expert',
      phone: '+01 234 567 892',
      email: 'michel@realar.com',
      image: '/images/team_michel_smith_1796794164440.jpg',
      socials: {
        facebook: '#contact',
        twitter: '#contact',
        linkedin: '#contact',
        instagram: '#contact',
        youtube: '#contact',
      },
    },
    {
      id: 'team-3',
      name: 'Sara Prova',
      role: 'Property Expert',
      phone: '+01 234 567 893',
      email: 'sara@realar.com',
      image: '/images/team_sara_prova_1796794163499.jpg',
      socials: {
        facebook: '#contact',
        twitter: '#contact',
        linkedin: '#contact',
        instagram: '#contact',
        youtube: '#contact',
      },
    },
    {
      id: 'team-4',
      name: 'Elena Vance',
      role: 'Senior Investment Advisor',
      phone: '+01 234 567 894',
      email: 'elena@realar.com',
      image: '/images/team_janny_mari_1796794163720.jpg',
      socials: {
        facebook: '#contact',
        twitter: '#contact',
        linkedin: '#contact',
        instagram: '#contact',
        youtube: '#contact',
      },
    },
  ],
  consulting: {
    heading: 'Buying & Selling We Make It Simple',
    description:
      'Transparent architectural valuations, curated off-market viewings, and streamlined closing guidance from initial inquiry to handover.',
    image: '/images/luxury_living_interior_1796794162387.jpg',
  },
  testimonials: [
    {
      id: 'test-1',
      quote:
        'Home is where love resides, memories are created, and dreams are nurtured. I found my sanctuary in this remarkable property—warm natural light, thoughtful floor planning, and effortless guidance from Realar from day one.',
      rating: 5,
      clientName: 'Brooklyn Simmons',
      clientRole: 'Architectural Director, Studio North',
      avatar: '/images/team_sara_prova_1796794163499.jpg',
      primaryImage: '/images/hero_modern_villa_1796794162444.jpg',
      secondaryImage: '/images/luxury_living_interior_1796794162387.jpg',
    },
    {
      id: 'test-2',
      quote:
        'Realar handled our coastal villa acquisition with extraordinary clarity. Their architectural floor plan walkthroughs saved us weeks of travel, and closing settled smoothly ahead of schedule.',
      rating: 5,
      clientName: 'Marcus Sterling',
      clientRole: 'Managing Partner, Sterling Capital',
      avatar: '/images/team_michel_smith_1796794164440.jpg',
      primaryImage: '/images/eco_solar_residence_1796794161626.jpg',
      secondaryImage: '/images/hero_modern_villa_1796794162444.jpg',
    },
    {
      id: 'test-3',
      quote:
        'Every detail from solar performance specs to terrace acoustics was verified before we stepped inside. Moving into Realar Residence felt immediate, calm, and completely transparent.',
      rating: 5,
      clientName: 'Amara Chen',
      clientRole: 'Principal Designer, Atelier K',
      avatar: '/images/team_janny_mari_1796794163720.jpg',
      primaryImage: '/images/luxury_living_interior_1796794162387.jpg',
      secondaryImage: '/images/eco_solar_residence_1796794161626.jpg',
    },
    {
      id: 'test-4',
      quote:
        'Home is where love resides, memories are created, and dreams are nurtured. Finding a residence with natural daylight, smart solar orientation, and attentive guidance made all the difference.',
      rating: 5,
      clientName: 'Ralph Edwards',
      clientRole: 'Property Investor, Coastal Holdings',
      avatar: '/images/team_michel_smith_1796794164440.jpg',
      primaryImage: '/images/hero_modern_villa_1796794162444.jpg',
      secondaryImage: '/images/eco_solar_residence_1796794161626.jpg',
    },
  ],
  mobileApp: {
    heading: "Get A Luxury Home It's Easy",
    description:
      'Browse verified architectural listings, inspect interactive floor plans, and schedule private viewings from anywhere.',
    backgroundImage: '/images/eco_solar_residence_1796794161626.jpg',
  },
  blogs: [
    {
      id: 'blog-1',
      category: 'Property',
      title: 'Passive Solar Orientation & Modern Glass Architecture',
      excerpt:
        'Realar Residence integrates deep overhangs, triple-glazed thermal glass, and rooftop solar arrays so daylight warms living volumes without summer glare.',
      subHeading:
        'Realar Residence promotes sustainable energy design with solar-oriented glass and passive cooling corridors.',
      fullContent: [
        'Modern luxury architecture has shifted decisively from purely sculptural glass boxes to climate-responsive sanctuaries. At Realar Residence, every wing is oriented along the solar arc to capture gentle morning light while shielding afternoon lounges beneath deep cantilevered soffits.',
        'By pairing architectural concrete thermal mass with high-efficiency rooftop solar tiles, homeowners reduce annual grid demand by over 60% without compromising expansive floor-to-ceiling views.',
        'When touring a contemporary home, look closely at overhang depth, glazing U-values, and cross-ventilation corridors—those quiet engineering choices define daily comfort for decades.',
      ],
      quote: {
        text: 'Gather with family on a sunlit limestone terrace where passive shading, ocean breezes, and solar autonomy work quietly behind timeless craftsmanship.',
        author: 'Michel Clarck',
      },
      secondaryHeading: 'Residence is not just a place to live—it is a sustainable way of life.',
      secondaryIntro:
        'Whether hosting private dinners or working remotely beside natural courtyard greenery, smart glazing and thermal mass sustain effortless year-round equilibrium.',
      secondaryImage: '/images/luxury_living_interior_1796794162387.jpg',
      secondaryImageAlt: 'Sunlit modern open-plan kitchen and oak dining counter inside Realar Residence',
      takeaways: [
        'Solar Envelope: Deep horizontal concrete eaves block harsh high-angle summer rays while welcoming warming winter sun across travertine floors.',
        'Triple-Glazed Privacy: Acoustic low-iron glazing keeps coastal wind and urban street sound outside while preserving crisp panoramic sightlines.',
      ],
      tags: ['Apartment', 'Innovate', 'Luxury', 'Modern', 'Real Estate'],
      author: 'Realar',
      date: 'June 9, 2024',
      readTime: '4 min read',
      image: '/images/hero_modern_villa_1796794162444.jpg',
      imageAlt: 'Evening exterior of solar-oriented glass and concrete villa overlooking pool',
    },
    {
      id: 'blog-2',
      category: 'Apartment',
      title: 'Indoor-Outdoor Courtyard Planning For Urban Calm',
      excerpt:
        'Thoughtful courtyard setbacks, natural travertine acoustics, and private greenery transform compact residential plots into quiet architectural retreats.',
      subHeading:
        'Centered design brings natural light, limestone materiality, and planted terraces into everyday apartment living.',
      fullContent: [
        'True residential tranquility comes from spatial sequencing rather than sheer square footage. Placing a planted courtyard at the center of the floor plan pulls natural light deep into hallways, kitchens, and stairwells.',
        'Our architectural teams specify honed travertine, acoustic oak slats, and seamless flush-track sliding doors so living rooms expand naturally into shaded garden terraces.',
        'Whether evaluating a coastal estate or an urban penthouse, prioritizing sightlines to greenery and water consistently elevates both daily wellbeing and long-term resale resilience.',
      ],
      quote: {
        text: 'Balanced proportions and unobstructed garden sightlines turn city apartments into restorative sanctuaries that breathe with the seasons.',
        author: 'Janny Mari',
      },
      secondaryHeading: 'Thoughtful floor zoning separates quiet suites from entertaining volumes.',
      secondaryIntro:
        'Flush exterior thresholds let kitchen islands and lounge seating flow directly outdoors while acoustic bedroom wings remain sheltered.',
      secondaryImage: '/images/hero_modern_villa_1796794162444.jpg',
      secondaryImageAlt: 'Cantilevered twilight courtyard terrace reflecting warm interior light',
      takeaways: [
        'Acoustic Isolation: Layered timber soffits and cushioned stone subfloors minimize reverberation across double-height entertaining spaces.',
        'Daylight Penetration: Corner window placements bring balanced dual-aspect daylight to workspaces and primary bedroom suites.',
      ],
      tags: ['Apartment', 'Buyer', 'Luxury', 'Modern'],
      author: 'Realar',
      date: 'April 17, 2024',
      readTime: '5 min read',
      image: '/images/eco_solar_residence_1796794161626.jpg',
      imageAlt: 'Modern stone and wood house overlooking sunlit courtyard lawn',
    },
    {
      id: 'blog-3',
      category: 'Modern Houses',
      title: 'Sustainable Timber & Stone Residences Built For Generations',
      excerpt:
        'Explore how sustainably sourced cedar soffits, integrated solar roofing, and architectural masonry come together across our newest hillside estates.',
      subHeading:
        'Realar Residence promotes sustainable transportation options, with dedicated EV bays and solar-first site planning.',
      fullContent: [
        'Welcome to Realar Residence, where sustainability meets comfort in every corner. In this architectural study, we explore green innovations seamlessly integrated into natural stone and timber volumes—creating a uniquely calm living experience.',
        'Every structural choice balances longevity with tactile warmth: thermally broken bronze frames, reclaimed white oak stair treads, and rain-harvesting landscape basins reduce operational footprint while aging gracefully.',
        'Morning routines unfold beside sunlit courtyard doors, while evening gatherings center around quiet low-energy outdoor hearths powered by stored rooftop solar.',
      ],
      quote: {
        text: 'Join neighbors for an eco-friendly terrace evening overlooking landscaped native gardens—crafted around sustainable energy and timeless form.',
        author: 'Michel Clarck',
      },
      secondaryHeading: 'Residence is not just a place to live—it is a sustainable way of life.',
      secondaryIntro:
        'Whether working from home or commuting nearby, energy-efficient envelopes and smart load monitoring keep environmental impact minimal.',
      secondaryImage: '/images/luxury_living_interior_1796794162387.jpg',
      secondaryImageAlt: 'Modern island kitchen and open staircase overlooking garden terrace pool',
      takeaways: [
        'Neighborhood Evaluation: Choosing an enduring address starts with microclimate orientation, walkable greenways, and proven infrastructure.',
        'First-Principles Buying Guide: Understanding structural framing, glazing ratings, and long-term maintenance protects both comfort and equity.',
      ],
      tags: ['Apartment', 'Buyer', 'Luxury', 'Modern', 'Real Estate'],
      author: 'Realar',
      date: 'April 17, 2024',
      readTime: '6 min read',
      image: '/images/eco_solar_residence_1796794161626.jpg',
      imageAlt: 'Architectural gabled stone and timber residence with driveway and solar roof',
    },
    {
      id: 'blog-4',
      category: 'Bungalow',
      title: 'Single-Level Coastal Bungalow Blueprints & Pool Terraces',
      excerpt:
        'Discover seamless step-free living across wide travertine pavilions where bedrooms, lounges, and reflection pools share one continuous horizon.',
      subHeading:
        'Wide single-level spans create effortless circulation between private suites and waterfront lounging decks.',
      fullContent: [
        'Step-free architectural bungalows are experiencing a renaissance among discerning coastal buyers. By eliminating vertical stairwells, natural daylight reaches every corridor through linear skylights and clerestory glass.',
        'Wide cantilevered roofs frame ocean breezes while sheltering outdoor dining tables from midday glare, turning the lap pool edge into an extension of the main living room.',
        'Custom sliding pocket walls tuck completely into stone piers, letting owners open an entire thirty-foot facade with a single fingertip glide.',
      ],
      quote: {
        text: 'Single-level living frees architecture to hug the coastline gently, placing water, sky, and quiet gardens within arm’s reach.',
        author: 'Sara Prova',
      },
      secondaryHeading: 'Material honesty defines modern bungalow interiors.',
      secondaryIntro:
        'Honed limestone tiles flow seamlessly from interior gallery hallways onto heated pool coping without visual interruption.',
      secondaryImage: '/images/hero_modern_villa_1796794162444.jpg',
      secondaryImageAlt: 'Reflections across coastal infinity pool beneath glass cantilevered bungalow wing',
      takeaways: [
        'Universal Circulation: Zero-threshold doorways and 48-inch gallery corridors ensure lifelong comfort and museum-like calm.',
        'Landscape Integration: Native coastal grasses and shaded pergolas cool breezes naturally before entering living rooms.',
      ],
      tags: ['Buyer', 'Modern', 'Sale', 'Real Estate'],
      galleryImages: [
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Single-level gable bungalow facade and landscaped lawn',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Sunlit interior bungalow lounge with sliding terrace glass',
        },
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Twilight pool pavilion overlooking water horizon',
        },
      ],
      author: 'Realar',
      date: 'March 17, 2024',
      readTime: '5 min read',
      image: '/images/eco_solar_residence_1796794161626.jpg',
      imageAlt: 'Gallery preview of single-level Realar architectural bungalow',
    },
    {
      id: 'blog-5',
      category: 'Real Estate',
      title: 'Discover Unparalleled Expertise In Luxury Valuation',
      excerpt:
        'How architectural provenance, solar autonomy, and bespoke material specifications drive resilient long-term appreciation in premier residential markets.',
      subHeading:
        'Understanding the architectural fundamentals that distinguish generational trophy assets from conventional inventory.',
      fullContent: [
        'Evaluating an architectural residence requires looking far beyond price-per-square-foot averages. Sightline permanence, lot topography, daylight exposure, and custom millwork integrity weigh heavily in private buyer demand.',
        'At Realar Advisory, every valuation pairs comparable market transactions with an architectural inspection of envelope performance, glazing systems, and landscape maturity.',
        'Buyers and sellers alike benefit from transparent documentation before entering negotiations, ensuring swift, confident closings.',
      ],
      quote: {
        text: 'Architectural quality compounds in value when location permanence meets verified craftsmanship and thoughtful energy performance.',
        author: 'Basila Smith',
      },
      secondaryHeading: 'Data-backed advisory tailored for discreet private acquisitions.',
      secondaryIntro:
        'Our quarterly market briefings benchmark off-market sales across coastal and metropolitan design districts.',
      secondaryImage: '/images/eco_solar_residence_1796794161626.jpg',
      secondaryImageAlt: 'Custom solar-roofed residence evaluated by Realar valuation advisory',
      takeaways: [
        'Provenance Documentation: As-built architectural drawings and energy audits accelerate underwriting and elevate buyer confidence.',
        'Hold-Period Resilience: Homes designed around flexible guest suites and outdoor terraces consistently outperform cyclical dips.',
      ],
      tags: ['Innovate', 'Luxury', 'Real Estate', 'Sale'],
      author: 'Realar',
      date: 'March 04, 2024',
      readTime: '4 min read',
      image: '/images/luxury_living_interior_1796794162387.jpg',
      imageAlt: 'Double-height travertine living room evaluated for luxury portfolio',
    },
  ],
  aboutPage: {
    heroTitle: 'About Us',
    heroImage: '/images/hero_modern_villa_1796794162444.jpg',
    visionMission: {
      heading: 'Realar Vision & Mission',
      topParagraphs: [
        'You are the center of our process. Your needs, your wants, and your architectural goals guide every site evaluation, keeping the journey calm and transparent without ever rushing an important decision.',
        'Full transparency is our commitment. We stay closely connected from initial private tour through closing, clearly outlining every milestone and collaborating with you on bespoke residence details.',
      ],
      bottomParagraphs: [
        'We curate homes built for how people truly live. Centered Design is our philosophy, creating balanced architectural spaces that elevate daily calm and natural flow.',
        'Every floor plan focuses on three enduring qualities: generous natural light, tactile stone and timber materials, and passive cross-ventilation that supports long-term comfort and energy resilience.',
      ],
      topImage: '/images/luxury_living_interior_1796794162387.jpg',
      topImageAlt: 'Sunlit Realar architectural interior gallery lounge',
      bottomImage: '/images/eco_solar_residence_1796794161626.jpg',
      bottomImageAlt: 'Modern gabled stone and timber residence at twilight',
    },
    whyChooseUs: {
      heading: 'Why Choose Us?',
      subheading:
        'We are a real estate firm with over 20 years of expertise, and our main goal is to provide amazing locations to our partners and clients. Within the luxury real estate market, our agency offers customized solutions.',
      galleryImages: [
        {
          src: '/images/hero_modern_villa_1796794162444.jpg',
          alt: 'Contemporary cantilevered villa overlooking infinity water terrace',
        },
        {
          src: '/images/eco_solar_residence_1796794161626.jpg',
          alt: 'Gabled stone and timber pavilion with solar roofing',
        },
        {
          src: '/images/luxury_living_interior_1796794162387.jpg',
          alt: 'Open-plan architectural kitchen and sunlit travertine living volume',
        },
      ],
    },
    partners: [
      { id: 'p-1', title: 'Realar Property', subtitle: 'Living Solutions', icon: 'building' },
      { id: 'p-2', title: 'Realar Property', subtitle: 'Living Solutions', icon: 'building2' },
      { id: 'p-3', title: 'Realar Property', subtitle: 'Living Solutions', icon: 'home' },
      { id: 'p-4', title: 'Realar Property', subtitle: 'Living Solutions', icon: 'landmark' },
      { id: 'p-5', title: 'Realar Property', subtitle: 'Living Solutions', icon: 'castle' },
      { id: 'p-6', title: 'Realar Property', subtitle: 'Living Solutions', icon: 'compass' },
    ],
  },
  contactPage: {
    heroTitle: 'Contact',
    heroImage: '/images/luxury_living_interior_1796794162387.jpg',
    eyebrow: 'Get In Touch',
    heading: 'Our Contact Information',
    cards: [
      {
        id: 'contact-address',
        title: 'Our Address',
        iconName: 'address',
        lines: [{ label: '2690 Hiltona Street Victoria Road, New York, Canada' }],
      },
      {
        id: 'contact-phone',
        title: 'Phone Number',
        iconName: 'phone',
        lines: [
          { label: '+01 234 567 890', href: 'tel:+01234567890' },
          { label: '+09 876 543 210', href: 'tel:+09876543210' },
        ],
      },
      {
        id: 'contact-email',
        title: 'Email Address',
        iconName: 'email',
        lines: [
          { label: 'mailinfo00@realar.com', href: 'mailto:mailinfo00@realar.com' },
          { label: 'support24@realar.com', href: 'mailto:support24@realar.com' },
        ],
      },
    ],
    visitSection: {
      formHeading: 'Schedule a visit',
      backgroundImage: '/images/luxury_living_interior_1796794162387.jpg',
      backgroundImageAlt: 'Sunlit architectural living and kitchen interior at Realar Residence',
      serviceOptions: [
        'Real Estate',
        'Luxury Villa Viewing',
        'Property Valuation',
        'Property Management',
        'Invest Opportunities',
      ],
      mapLocation: {
        name: 'Realar Head Office',
        address: '2690 Hiltona Street Victoria Road, New York, Canada',
        rating: 4.9,
        reviewCount: '1,240',
        coordinatesLabel: '40.7580° N, 73.9855° W',
        landmarks: [
          { id: 'lm-gallery', label: 'Realar Flagship Gallery · Main Office', x: 420, y: 375 },
          { id: 'lm-courtyard', label: 'Victoria Courtyard Villas · 4 min walk', x: 255, y: 245 },
          { id: 'lm-harbor', label: 'Waterfront Pavilion · 6 min drive', x: 585, y: 495 },
        ],
      },
    },
  },
};
