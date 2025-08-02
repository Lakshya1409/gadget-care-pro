import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Star } from "lucide-react";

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
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold">
                TechFix Pro
              </span>
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              Professional tech repair services with over 10 years of experience. 
              We fix laptops, mobiles, and tablets with guaranteed quality and fast turnaround.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <span className="text-background/80">4.9/5 from 2,500+ reviews</span>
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
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">(555) 123-TECH</p>
                  <p className="text-sm text-background/70">24/7 Support</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium">repair@techfixpro.com</p>
                  <p className="text-sm text-background/70">Quick Response</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-success" />
                <div>
                  <p className="font-medium">123 Tech Street</p>
                  <p className="text-sm text-background/70">Downtown, City 12345</p>
                </div>
              </div>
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
                "Laptop Screen Repair",
                "Mobile Screen Replacement",
                "Tablet Repair Services",
                "Battery Replacement",
                "Water Damage Recovery",
                "Hardware Upgrades",
                "Software Troubleshooting",
                "Data Recovery"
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
                    <div className="flex justify-between">
                      <span>Mon - Fri</span>
                      <span className="text-background/80">9AM - 7PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="text-background/80">10AM - 6PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-background/80">12PM - 5PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Quick Links</h4>
              <ul className="space-y-1 text-sm">
                <li><Link to="/about" className="text-background/80 hover:text-background transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="text-background/80 hover:text-background transition-colors">Contact</Link></li>
                <li><a href="#service-form" className="text-background/80 hover:text-background transition-colors">Get Quote</a></li>
                <li><a href="#services" className="text-background/80 hover:text-background transition-colors">Services</a></li>
                <li><span className="text-background/80">Privacy Policy</span></li>
                <li><span className="text-background/80">Terms of Service</span></li>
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
              © {currentYear} TechFix Pro. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-background/70">
              <span>Licensed & Insured</span>
              <span>•</span>
              <span>1-Year Warranty</span>
              <span>•</span>
              <span>Expert Technicians</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};