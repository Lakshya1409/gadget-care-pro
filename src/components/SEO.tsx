import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { config } from "@/config/site-config";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export const SEO = ({
  title,
  description,
  keywords,
  image = "/og-image.jpg",
  url,
  type = "website",
  noindex = false,
  publishedTime,
  modifiedTime,
  author,
  section,
  tags,
}: SEOProps) => {
  const location = useLocation();

  useEffect(() => {
    // Update document title
    const fullTitle = title
      ? `${title} | ${config.site.name}`
      : `${config.site.name} - Best Laptop, Mobile & Tablet Repair Service in Tricity`;
    document.title = fullTitle;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        description ||
        "Click All Done offers professional laptop repair, mobile repair, and tablet repair services in Tricity (Chandigarh, Mohali, Panchkula). Free pick and drop service, 25+ years experience."
      );
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute(
        "content",
        keywords ||
        "laptop repair, mobile repair, tablet repair, computer repair, phone repair, Chandigarh, Mohali, Panchkula, Tricity, pick and drop service, same day repair, professional repair"
      );
    }

    // Update robots meta tag
    const metaRobots = document.querySelector('meta[name="robots"]');
    if (metaRobots) {
      metaRobots.setAttribute(
        "content",
        noindex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      );
    }

    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const fullUrl = url || `https://clickalldone.com${location.pathname}`;
      canonical.setAttribute("href", fullUrl);
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", fullTitle);
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        description ||
        "Professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience."
      );
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      const fullUrl = url || `https://clickalldone.com${location.pathname}`;
      ogUrl.setAttribute("content", fullUrl);
    }

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      const fullImageUrl = image.startsWith('http') ? image : `https://clickalldone.com${image}`;
      ogImage.setAttribute("content", fullImageUrl);
    }

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) {
      ogType.setAttribute("content", type);
    }

    // Update Twitter tags
    const twitterTitle = document.querySelector(
      'meta[property="twitter:title"]'
    );
    if (twitterTitle) {
      twitterTitle.setAttribute("content", fullTitle);
    }

    const twitterDescription = document.querySelector(
      'meta[property="twitter:description"]'
    );
    if (twitterDescription) {
      twitterDescription.setAttribute(
        "content",
        description ||
        "Professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience."
      );
    }

    const twitterUrl = document.querySelector('meta[property="twitter:url"]');
    if (twitterUrl) {
      const fullUrl = url || `https://clickalldone.com${location.pathname}`;
      twitterUrl.setAttribute("content", fullUrl);
    }

    const twitterImage = document.querySelector(
      'meta[property="twitter:image"]'
    );
    if (twitterImage) {
      const fullImageUrl = image.startsWith('http') ? image : `https://clickalldone.com${image}`;
      twitterImage.setAttribute("content", fullImageUrl);
    }

    // Update page-specific schema markup
    updateSchemaMarkup(
      title,
      description,
      url || `https://clickalldone.com${location.pathname}`,
      publishedTime,
      modifiedTime,
      author,
      section,
      tags
    );

    // Add breadcrumb schema
    addBreadcrumbSchema(location.pathname);

    // Add FAQ schema for service pages
    if (location.pathname === '/services') {
      addFAQSchema();
    }
  }, [title, description, keywords, image, url, type, location.pathname, noindex, publishedTime, modifiedTime, author, section, tags]);

  return null; // This component doesn't render anything
};

const updateSchemaMarkup = (
  title?: string,
  description?: string,
  url?: string,
  publishedTime?: string,
  modifiedTime?: string,
  author?: string,
  section?: string,
  tags?: string[]
) => {
  // Remove existing schema markup
  const existingSchema = document.querySelector(
    'script[type="application/ld+json"]'
  );
  if (existingSchema) {
    existingSchema.remove();
  }

  // Create new schema markup based on the page
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name:
      title ||
      "Click All Done - Best Laptop, Mobile & Tablet Repair Service in Tricity",
    description:
      description ||
      "Professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience.",
    url: url || "https://clickalldone.com",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Click All Done",
      alternateName: ["Click All Done India", "Click All Done Tricity"],
      description:
        "Professional laptop repair, mobile repair, and tablet repair services in Tricity (Chandigarh, Mohali, Panchkula)",
      url: "https://clickalldone.com",
      telephone: "+91-98765-43210",
      email: config.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: config.location.addresses[0].address,
        addressLocality: "Kharar",
        addressRegion: "Punjab",
        postalCode: "140301",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 30.7333,
        longitude: 76.7794,
      },
      openingHours: "Mo-Su 09:00-21:00",
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, Credit Card, UPI, Digital Payments",
      areaServed: config.location.serviceAreas,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Device Repair Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Laptop Repair",
              description: "Professional laptop repair services including screen replacement, keyboard repair, hardware upgrade, virus removal, data recovery, and performance optimization",
              provider: {
                "@type": "LocalBusiness",
                name: "Click All Done"
              }
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobile Repair",
              description: "Expert mobile phone repair services including screen repair, battery replacement, water damage repair, camera fix, charging port repair, and speaker repair",
              provider: {
                "@type": "LocalBusiness",
                name: "Click All Done"
              }
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Tablet Repair",
              description: "Comprehensive tablet repair services including screen replacement, port repair, performance optimization, data recovery, battery service, and WiFi issues",
              provider: {
                "@type": "LocalBusiness",
                name: "Click All Done"
              }
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pick and Drop Service",
              description: "Free pickup and delivery service for device repairs in Tricity area",
              provider: {
                "@type": "LocalBusiness",
                name: "Click All Done"
              }
            }
          }
        ]
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: config.business.rating.score,
        reviewCount: config.business.rating.reviews,
        bestRating: config.business.rating.maxScore,
        worstRating: "1",
      },
      review: [
        {
          "@type": "Review",
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5"
          },
          author: {
            "@type": "Person",
            name: "Rajesh Kumar"
          },
          reviewBody: "बहुत अच्छी सर्विस! मेरे लैपटॉप को उठाया और उसी दिन ठीक करके वापस लाया। टेक्निशियन बहुत प्रोफेशनल था।",
          datePublished: "2024-01-15"
        },
        {
          "@type": "Review",
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5"
          },
          author: {
            "@type": "Person",
            name: "Priya Sharma"
          },
          reviewBody: "Excellent mobile repair service. Fixed my phone screen in just 2 hours. Very professional and affordable.",
          datePublished: "2024-01-10"
        }
      ],
      sameAs: [
        "https://www.facebook.com/clickalldone",
        "https://www.instagram.com/clickalldone",
        "https://www.youtube.com/@clickalldone"
      ]
    },
    ...(publishedTime && { datePublished: publishedTime }),
    ...(modifiedTime && { dateModified: modifiedTime }),
    ...(author && { author: { "@type": "Person", name: author } }),
    ...(section && { mainEntityOfPage: section }),
    ...(tags && { keywords: tags.join(", ") })
  };

  // Add the new schema markup
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
};

const addBreadcrumbSchema = (pathname: string) => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://clickalldone.com"
      }
    ]
  };

  // Add page-specific breadcrumbs
  if (pathname === '/about') {
    breadcrumbSchema.itemListElement.push({
      "@type": "ListItem",
      "position": 2,
      "name": "About Us",
      "item": "https://clickalldone.com/about"
    });
  } else if (pathname === '/services') {
    breadcrumbSchema.itemListElement.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://clickalldone.com/services"
    });
  } else if (pathname === '/pick-and-drop') {
    breadcrumbSchema.itemListElement.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Pick & Drop Service",
      "item": "https://clickalldone.com/pick-and-drop"
    });
  }

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(breadcrumbSchema);
  document.head.appendChild(script);
};

const addFAQSchema = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long does laptop repair take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most laptop repairs are completed within 24-48 hours. Screen replacements and simple repairs can often be done same-day. Complex hardware issues may take 2-3 business days."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer warranty on repairs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide 90-day warranty on all repairs and 1-year warranty on replaced parts. This covers both workmanship and materials."
        }
      },
      {
        "@type": "Question",
        "name": "Is pick and drop service free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our pick and drop service is completely free for all customers in Tricity area (Chandigarh, Mohali, Panchkula, Kharar, Zirakpur, Kurali)."
        }
      },
      {
        "@type": "Question",
        "name": "What types of devices do you repair?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We repair all brands of laptops, mobile phones, tablets, and computers including Apple, Samsung, Dell, HP, Lenovo, Asus, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide data recovery services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer professional data recovery services for laptops, hard drives, and mobile devices. We use advanced tools to recover data from damaged or corrupted storage."
        }
      }
    ]
  };

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(faqSchema);
  document.head.appendChild(script);
};
