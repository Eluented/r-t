'use client';

import Script from 'next/script';

interface StructuredDataProps {
  type?: 'home' | 'english' | 'maths' | 'about' | 'contact' | 'advocacy';
}

export default function StructuredData({ type = 'home' }: StructuredDataProps) {
  const baseUrl = 'https://rosalindstuition.com';
  const serviceAreaNames = [
    'Edgware',
    'Barnet',
    'Burnt Oak',
    'Finchley',
    'Fortis Green',
    'Hampstead Garden Suburb',
    'Church End',
    'Highgate',
    'Hampstead',
    'Muswell Hill',
    'Friern Barnet',
    'Southgate',
    'Woodside Park',
    'Totteridge',
    'Whetstone',
    'Oakwood',
    'Cockfosters',
    'Oakleigh Park',
    'Hendon',
    'Brent Cross',
    'Stanmore',
    'Mill Hill',
    'Highwood Hill',
    'Colindale',
    'Kingsbury',
    'Queensbury',
    'Belmont',
    'Golders Green',
    'Hadley Wood',
    'Wembley',
    'Harrow on the Hill',
    'Harrow Weald',
    'Pinner',
    'Hatch End',
    'Arkley',
    'Watford',
    'Borehamwood',
    'Elstree',
    'Radlett',
    'Shenley',
    'Oxhey',
    'Carpenders Park',
    'Bushey',
    'Bushey Heath',
    'Caldecott Hill',
  ];
  const serviceAreas = serviceAreaNames.map((name) => ({
    '@type': 'Place',
    name,
  }));

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: "Rosalind's Tuition",
    alternateName: ['Rosalinds Tuition', 'Rosalind’s Tuition'],
    description: '30+ years of experience in Maths & English tutoring. Specialist support for SEN, dyslexia, dyscalculia, and EAL learners.',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Edgware',
      addressRegion: 'London',
      addressCountry: 'GB',
    },
    areaServed: serviceAreas,
    telephone: '+44 7908 845498',
    email: 'rosalindstuition@gmail.com',
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: "Rosalind's Tuition",
    inLanguage: 'en-GB',
    publisher: {
      '@id': `${baseUrl}/#localbusiness`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/contact?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const siteNavigationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      { '@type': 'SiteNavigationElement', position: 1, name: 'English Tutor', url: `${baseUrl}/english` },
      { '@type': 'SiteNavigationElement', position: 2, name: 'Maths Tutor', url: `${baseUrl}/maths` },
      { '@type': 'SiteNavigationElement', position: 3, name: 'Parent Advocacy Support', url: `${baseUrl}/advocacy` },
      { '@type': 'SiteNavigationElement', position: 4, name: 'About Rosalind', url: `${baseUrl}/about` },
      { '@type': 'SiteNavigationElement', position: 5, name: 'Contact Tutor', url: `${baseUrl}/contact` },
    ],
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: "Rosalind's Tuition",
    alternateName: ['Rosalinds Tuition', 'Rosalind’s Tuition'],
    image: `${baseUrl}/rosalind_portrait1.webp`,
    description: 'Maths and English tutor offering one-to-one tuition in Edgware, Barnet, Finchley, Hampstead, Mill Hill, Stanmore, Borehamwood, Radlett, Watford and surrounding areas, with 30+ years of experience.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Edgware',
      addressLocality: 'London',
      addressCountry: 'GB',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.6195,
      longitude: -0.2763,
    },
    url: baseUrl,
    areaServed: serviceAreas,
    telephone: '+44 7908 845498',
    email: 'rosalindstuition@gmail.com',
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Private Tutoring',
    areaServed: serviceAreas,
    provider: {
      '@id': `${baseUrl}/#localbusiness`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tutoring Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Maths Tutoring',
            description: 'One-to-one maths tutoring for Key Stages 1-3, including SEN support and exam preparation',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'English Tutoring',
            description: 'One-to-one English tutoring covering phonics, grammar, creative writing, and exam skills',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEN Support',
            description: 'Specialist support for dyslexia, dyscalculia, autism (neurodiverse), and other learning differences',
          },
        },
      ],
    },
  };

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rosalind',
    jobTitle: 'Private Tutor',
    description: '30+ years of experience in Maths & English tutoring with specialist SEN expertise',
    knowsAbout: [
      'Mathematics Education',
      'English Language Teaching',
      'Special Educational Needs',
      'Dyslexia Support',
      'Dyscalculia Support',
      'EAL Teaching',
    ],
    worksFor: {
      '@id': `${baseUrl}/#localbusiness`,
    },
    sameAs: [
      'https://www.linkedin.com/in/rosalind-reindorp-49a3a971/',
      'https://www.facebook.com/people/Rosalinds-Tuition/61562163959929/',
      'https://www.instagram.com/rosalindstuition/',
    ],
  };

  const pageNames: Record<NonNullable<StructuredDataProps['type']>, string> = {
    home: 'Home',
    english: 'English Tutor',
    maths: 'Maths Tutor',
    about: 'About Rosalind',
    contact: 'Contact Tutor',
    advocacy: 'Parent Advocacy Support',
  };

  const contactFaqSchema = type === 'contact' ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How quickly will you respond?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'I aim to respond to all inquiries within 24 hours, usually much sooner during business hours.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is the first consultation free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Yes! The initial consultation is completely free with no obligation, so we can discuss your child's needs.",
        },
      },
      {
        '@type': 'Question',
        name: 'Do you offer online tutoring?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, I offer both in-person tutoring in North West London and online sessions via video call.',
        },
      },
      {
        '@type': 'Question',
        name: 'What age groups do you teach?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'I teach children across Key Stages 1-3, covering primary and secondary education (ages 5-16).',
        },
      },
    ],
  } : null;

  const breadcrumbSchema = type !== 'home' ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageNames[type],
        item: `${baseUrl}/${type}`,
      },
    ],
  } : null;

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <Script
        id="site-navigation-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(siteNavigationSchema),
        }}
      />
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />
      {breadcrumbSchema && (
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
      )}
      {contactFaqSchema && (
        <Script
          id="contact-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(contactFaqSchema),
          }}
        />
      )}
    </>
  );
}
