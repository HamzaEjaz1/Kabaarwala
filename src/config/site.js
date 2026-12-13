import { FAQ_ITEMS, WHATSAPP, WHATSAPP_DISPLAY } from '../data/rates'

export const MOTTO = 'From Scrap to Value'

/** Replace # with live store URLs when apps are published. */
export const APP_LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=online.kabaarwala.app',
  appStore: 'https://apps.apple.com/app/kabaarwala/id000000000',
}

/** Replace with your official profile URLs. */
export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/kabaarwala',
  instagram: 'https://www.instagram.com/kabaarwala',
  tiktok: 'https://www.tiktok.com/@kabaarwala',
  linkedin: 'https://www.linkedin.com/company/kabaarwala',
}

export const SITE = {
  name: 'Kabaarwala.online',
  brand: 'Kabaarwala',
  motto: MOTTO,
  url: 'https://kabaarwala.online',
  title: 'Kabaarwala.online — Scrap Pickup Islamabad | Raddi, Metal, Plastic',
  description:
    'Sell raddi, cardboard, metal, plastic & e-waste in Islamabad. Free doorstep pickup, digital weighing in front of you, fixed daily rates & instant payment. Book on WhatsApp.',
  keywords:
    'kabaria Islamabad, raddi wala, scrap buyer Islamabad, kabaar rate today, newspaper raddi rate, sell scrap from home, plastic scrap Islamabad, metal scrap pickup',
  locale: 'en_PK',
  areaServed: 'Islamabad',
  address: {
    streetAddress: 'D-12 Markaz',
    addressLocality: 'Islamabad',
    addressCountry: 'PK',
  },
  hours: 'Monday–Saturday 9:00–19:00',
  openingHoursSpec: 'Mo-Sa 09:00-19:00',
  whatsapp: WHATSAPP,
  whatsappDisplay: WHATSAPP_DISPLAY,
  priceRange: '$$',
  sameAs: Object.values(SOCIAL_LINKS),
}

export const SOCIAL_PROOF = {
  pickupsCompleted: '500+',
  avgRating: '4.9',
  reviewCount: '120+',
  responseMins: '15',
}

export const TESTIMONIALS = [
  {
    name: 'Ayesha K.',
    area: 'F-10, Islamabad',
    text: 'Rider showed the scale reading clearly. Got JazzCash in two minutes — no bargaining.',
    stars: 5,
  },
  {
    name: 'Hassan Traders',
    area: 'Blue Area',
    text: 'We book cardboard every week. Fixed rates on the website save arguments with staff.',
    stars: 5,
  },
  {
    name: 'Bilal R.',
    area: 'G-11',
    text: 'Had old iron and newspapers piled up. Free pickup and honest weight — exactly what they promise.',
    stars: 5,
  },
]

/**
 * @param {{ areaName?: string, pageUrl?: string, pageTitle?: string, pageDescription?: string, breadcrumbs?: {name:string, path:string}[] }} [ctx]
 */
export function buildJsonLd(ctx = {}) {
  const areaServed = ctx.areaName ?? SITE.areaServed
  const pageUrl = ctx.pageUrl ?? SITE.url
  const pageTitle = ctx.pageTitle ?? SITE.title
  const pageDescription = ctx.pageDescription ?? SITE.description

  const graph = [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#business`,
      name: SITE.brand,
      url: SITE.url,
      description: SITE.description,
      telephone: `+${SITE.whatsapp}`,
      priceRange: SITE.priceRange,
      image: `${SITE.url}/og-image.svg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.streetAddress,
        addressLocality: SITE.address.addressLocality,
        addressCountry: SITE.address.addressCountry,
      },
      areaServed: { '@type': 'City', name: 'Islamabad' },
      openingHours: SITE.openingHoursSpec,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: SOCIAL_PROOF.avgRating,
        reviewCount: '120',
      },
      sameAs: SITE.sameAs,
    },
    {
      '@type': 'Service',
      name: 'Doorstep scrap pickup & recycling',
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: { '@type': 'Place', name: areaServed },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'PKR',
        description: 'Free pickup — you receive payment for scrap',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { '@id': `${SITE.url}/#business` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE.url}/areas?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@type': 'Place', name: areaServed },
    },
  ]

  if (ctx.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: ctx.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${SITE.url.replace(/\/$/, '')}${b.path}`,
      })),
    })
  } else {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}