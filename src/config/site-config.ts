import siteConfig from "./site-config.json";

export interface SiteConfig {
  site: {
    name: string;
    tagline: string;
    description: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    businessHours: {
      weekdays: string;
      saturday: string;
      sunday: string;
    };
  };
  services: {
    laptop: {
      name: string;
      description: string;
      image: string;
    };
    mobile: {
      name: string;
      description: string;
      image: string;
    };
    tablet: {
      name: string;
      description: string;
      image: string;
    };
    doorToDoor: {
      name: string;
      description: string;
      highlighted: boolean;
    };
  };
  social: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  email: {
    service: string;
    from: string;
    to: string;
    subject: string;
  };
}

export const config: SiteConfig = siteConfig;

// Helper functions to access config
export const getSiteName = () => config.site.name;
export const getSiteTagline = () => config.site.tagline;
export const getContactPhone = () => config.contact.phone;
export const getContactWhatsApp = () => config.contact.whatsapp;
export const getContactEmail = () => config.contact.email;
export const getBusinessHours = () => config.contact.businessHours;
export const getServiceInfo = (serviceType: keyof typeof config.services) =>
  config.services[serviceType];
