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
}

export const SEO = ({
  title,
  description,
  keywords,
  image = "/og-image.jpg",
  url,
  type = "website",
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
          "Click All Done offers professional laptop repair, mobile repair, and tablet repair services in Tricity (Chandigarh, Mohali, Panchkula). Free pick and drop service, 25+ years experience, 1-year warranty."
      );
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute(
        "content",
        keywords ||
          "laptop repair, mobile repair, tablet repair, computer repair, phone repair, Chandigarh, Mohali, Panchkula, Tricity, pick and drop service, same day repair, professional repair, warranty"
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

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        description ||
          "Professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience, 1-year warranty."
      );
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      const fullUrl = url || `https://clickalldone.com${location.pathname}`;
      ogUrl.setAttribute("content", fullUrl);
    }

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      ogImage.setAttribute("content", image);
    }

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) {
      ogType.setAttribute("content", type);
    }

    // Update Twitter tags
    const twitterTitle = document.querySelector('meta[property="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute("content", fullTitle);
    }

    const twitterDescription = document.querySelector('meta[property="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute(
        "content",
        description ||
          "Professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience, 1-year warranty."
      );
    }

    const twitterUrl = document.querySelector('meta[property="twitter:url"]');
    if (twitterUrl) {
      const fullUrl = url || `https://clickalldone.com${location.pathname}`;
      twitterUrl.setAttribute("content", fullUrl);
    }

    const twitterImage = document.querySelector('meta[property="twitter:image"]');
    if (twitterImage) {
      twitterImage.setAttribute("content", image);
    }

    // Update page-specific schema markup
    updateSchemaMarkup(title, description, url || `https://clickalldone.com${location.pathname}`);
  }, [title, description, keywords, image, url, type, location.pathname]);

  return null; // This component doesn't render anything
};

const updateSchemaMarkup = (title?: string, description?: string, url?: string) => {
  // Remove existing schema markup
  const existingSchema = document.querySelector('script[type="application/ld+json"]');
  if (existingSchema) {
    existingSchema.remove();
  }

  // Create new schema markup based on the page
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title || "Click All Done - Best Laptop, Mobile & Tablet Repair Service in Tricity",
    "description": description || "Professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience, 1-year warranty.",
    "url": url || "https://clickalldone.com",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Click All Done",
      "description": "Professional laptop repair, mobile repair, and tablet repair services in Tricity (Chandigarh, Mohali, Panchkula)",
      "url": "https://clickalldone.com",
      "telephone": config.contact.phone,
      "email": config.contact.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": config.location.addresses[0].address,
        "addressLocality": "Kharar",
        "addressRegion": "Punjab",
        "postalCode": "140301",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 30.7333,
        "longitude": 76.7794
      },
      "openingHours": "Mo-Su 09:00-21:00",
      "priceRange": "₹₹",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, Credit Card, UPI",
      "areaServed": config.location.serviceAreas,
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": config.business.rating.score,
        "reviewCount": config.business.rating.reviews,
        "bestRating": config.business.rating.maxScore,
        "worstRating": "1"
      }
    }
  };

  // Add the new schema markup
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}; 