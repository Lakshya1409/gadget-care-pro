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
    pickAndDrop: {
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
    emailjs: {
      serviceId: string;
      templateId: string;
      userId: string;
    };
  };
  location: {
    name: string;
    addresses: Array<{
      name: string;
      address: string;
      coordinates: string | null;
      googleMapLink: string;
    }>;
    city: string;
    state: string;
    pincode: string;
    googleMapLink: string;
    serviceAreas: string[];
    tricityDescription: string;
  };
  business: {
    experience: {
      years: string;
      label: string;
    };
    warranty: {
      duration: string;
      description: string;
    };
    rating: {
      score: string;
      maxScore: string;
      reviews: string;
      fullText: string;
    };
    stats: {
      devicesRepaired: string;
      successRate: string;
      supportHours: string;
    };
    team: Array<{
      name: string;
      role: string;
      experience: string;
      specialization: string;
    }>;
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
export const getLocation = () => config.location;
export const getServiceAreas = () => config.location.serviceAreas;
export const getAddresses = () => config.location.addresses;
export const getTricityDescription = () => config.location.tricityDescription;
export const getMohaliCenter = () =>
  config.location.addresses.find((addr) => addr.name === "Mohali Center");
export const getChandigarhCenter = () =>
  config.location.addresses.find((addr) => addr.name === "Chandigarh Center");
export const getKhararCenter = () =>
  config.location.addresses.find((addr) => addr.name === "Kharar Center");
export const getBusinessInfo = () => config.business;
export const getExperience = () => config.business.experience;
export const getWarranty = () => config.business.warranty;
export const getRating = () => config.business.rating;
export const getStats = () => config.business.stats;
export const getTeam = () => config.business.team;
