import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import { config } from "@/config/site-config";
import logo from "@/assets/site-logo.jpg";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-foreground to-secondary text-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt={config.site.name} className="h-12 w-auto" />
              <span className="text-xl font-bold text-background">
                Click-All DONE
              </span>
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              {config.site.description}
            </p>
            <div className="flex items-center gap-2 text-sm">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <span className="text-background/80">
                {config.business.rating.fullText}
              </span>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <a
                href={`tel:${config.contact.phone}`}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">{config.contact.phone}</p>
                  <p className="text-sm text-background/70">24/7 Support</p>
                </div>
              </a>
              <a
                href={`mailto:${config.contact.email}`}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <Mail className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium">{config.contact.email}</p>
                  <p className="text-sm text-background/70">Quick Response</p>
                </div>
              </a>
              <a
                href={config.location.googleMapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <MapPin className="w-5 h-5 text-success" />
                <div>
                  <p className="font-medium">
                    {config.location.city}, {config.location.state}
                  </p>
                  <p className="text-sm text-background/70">
                    {config.location.address}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {[
                `${config.services.laptop.name}`,
                `${config.services.mobile.name}`,
                `${config.services.tablet.name}`,
                "Battery Replacement",
                "Water Damage Recovery",
                "Hardware Upgrades",
                "Software Troubleshooting",
                "Data Recovery",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-background/80 hover:text-background transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hours & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6">Business Hours</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div className="text-sm">
                  <div className="space-y-1">
                    <div className="flex justify-between gap-2">
                      <span>Mon - Fri</span>
                      <span className="text-background/80">
                        {config.contact.businessHours.weekdays}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>Saturday</span>
                      <span className="text-background/80">
                        {config.contact.businessHours.saturday}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>Sunday</span>
                      <span className="text-background/80">
                        {config.contact.businessHours.sunday}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Quick Links</h4>
              <ul className="space-y-1 text-sm">
                <li>
                  <Link
                    to="/about"
                    className="text-background/80 hover:text-background transition-colors"
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <a
                    href="#service-form"
                    className="text-background/80 hover:text-background transition-colors"
                  >
                    Get Quote
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-background/80 hover:text-background transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <span className="text-background/80">Privacy Policy</span>
                </li>
                <li>
                  <span className="text-background/80">Terms of Service</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-background/20 mt-12 pt-8 text-center"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/70">
              © {currentYear} {config.site.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-background/70">
              <span>Licensed & Insured</span>
              <span>•</span>
              <span>{config.business.warranty.duration} Warranty</span>
              <span>•</span>
              <span>Expert Technicians</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={config.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-background transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
