import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Laptop,
  Smartphone,
  Tablet,
  Clock,
  Shield,
  Wrench,
  Truck,
  Home,
  Zap,
  CheckCircle,
  Star,
  Users,
  MapPin,
  Phone,
} from "lucide-react";
import laptopRepairImg from "@/assets/laptop-repair.jpg";
import mobileRepairImg from "@/assets/mobile-repair.jpg";
import tabletRepairImg from "@/assets/tablet-repair.jpg";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceForm } from "@/components/ServiceForm";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { config } from "@/config/site-config";
import heroBg from "@/assets/hero-bg.jpg";

const Services = () => {
  useScrollToTop();

  // Additional scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [defaultServiceType, setDefaultServiceType] = useState<
    "normal" | "pickAndDrop"
  >("normal");

  const handleGetStarted = () => {
    setDefaultServiceType("normal");
    const formElement = document.getElementById("service-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePickAndDropService = () => {
    setDefaultServiceType("pickAndDrop");
    const formElement = document.getElementById("service-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCloseForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const services = [
    {
      icon: Laptop,
      title: config.services.laptop.name,
      image: laptopRepairImg,
      description: config.services.laptop.description,
      features: [
        "Screen Replacement",
        "Keyboard Repair",
        "Hardware Upgrade",
        "Virus Removal",
        "Data Recovery",
        "Performance Optimization",
      ],
      popular: false,
    },
    {
      icon: Smartphone,
      title: config.services.mobile.name,
      image: mobileRepairImg,
      description: config.services.mobile.description,
      features: [
        "Screen Repair",
        "Battery Replacement",
        "Water Damage",
        "Camera Fix",
        "Charging Port",
        "Speaker Repair",
      ],
      popular: true,
    },
    {
      icon: Tablet,
      title: config.services.tablet.name,
      image: tabletRepairImg,
      description: config.services.tablet.description,
      features: [
        "Screen Replacement",
        "Port Repair",
        "Performance Fix",
        "Data Recovery",
        "Battery Service",
        "WiFi Issues",
      ],
      popular: false,
    },
  ];

  const pickAndDropFeatures = [
    {
      icon: Truck,
      title: "Convenient Pickup & Delivery",
      description:
        "We come to you! Free pickup and delivery within 20 miles of our service area.",
    },
    {
      icon: Home,
      title: "At-Home Service",
      description:
        "Some repairs can be completed right at your doorstep for maximum convenience.",
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description:
        "Book appointments that fit your schedule - early morning, evening, or weekends.",
    },
    {
      icon: Shield,
      title: "Same Warranty",
      description: `All pick and drop services come with the same ${config.business.warranty.duration} warranty as in-store repairs.`,
    },
  ];

  const whyChooseUs = [
    {
      icon: Star,
      title: "5-Star Rated",
      description: "Consistently rated 5 stars by our customers",
    },
    {
      icon: Users,
      title: "Expert Technicians",
      description: "Certified professionals with years of experience",
    },
    {
      icon: Zap,
      title: "Fast Service",
      description: "Most repairs completed within 24 hours",
    },
    {
      icon: CheckCircle,
      title: "Quality Guaranteed",
      description: `${config.business.warranty.duration} warranty on all repairs`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header onGetStarted={handleGetStarted} />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Tech repair workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-primary/20" />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="secondary" className="mb-6">
              Our Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Professional Tech
              <span className="text-gradient block">Repair Services</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              From laptops to smartphones, we provide expert repair services
              with convenience. Including our popular pick and drop service for
              maximum ease.
            </p>
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
            >
              Book Your Repair
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Device <span className="text-gradient">Repair Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional repair services for all your tech devices with
              guaranteed quality and fast turnaround times.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  className={`card-service group cursor-pointer h-full relative ${
                    service.popular ? "ring-2 ring-primary" : ""
                  }`}
                >
                  {service.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  )}
                  <div className="relative overflow-hidden rounded-lg mb-6">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3 mb-6">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 text-primary" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-end mt-auto">
                      <Button
                        onClick={handleGetStarted}
                        variant="outline"
                        size="sm"
                        className="hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pick and Drop Service */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-6">
              Pick and Drop Service
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We Come to <span className="text-gradient">You!</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Can't make it to our shop? No problem! Our pick and drop service
              brings professional tech repair right to your doorstep.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold mb-6">
                Convenient Pick and Drop Repair Service
              </h3>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  We understand that life gets busy and you can't always bring
                  your devices to us. That's why we offer our popular pick and
                  drop service that brings professional tech repair right to
                  your home or office.
                </p>
                <p>
                  Our mobile technicians are fully equipped with all the tools
                  and parts needed to diagnose and repair most common issues
                  on-site. For more complex repairs, we'll safely transport your
                  device to our workshop and return it to you when ready.
                </p>
                <p>
                  Available within 20 miles of our service area, with flexible
                  scheduling including early mornings, evenings, and weekends to
                  fit your busy lifestyle.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    Service Area: Tricity (
                    {config.location.serviceAreas.slice(0, 3).join(", ")})
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    Flexible scheduling available
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    Same warranty as in-store service
                  </span>
                </div>
              </div>

              <Button
                onClick={handlePickAndDropService}
                size="lg"
                className="mt-8 bg-gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
              >
                Schedule Pick and Drop Service
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {pickAndDropFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="p-6 card-service h-full">
                    <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose{" "}
              <span className="text-gradient">{config.site.name}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing the best tech repair experience
              possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-all duration-300">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Your Device Fixed?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book your repair today and experience our professional service.
              Available both in-store and pick and drop.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
              >
                Book Repair Now
              </Button>
              <a
                href={`tel:${config.contact.phone}`}
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Us: {config.contact.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <ServiceForm
        onClose={handleCloseForm}
        defaultServiceType={defaultServiceType}
      />
      <Footer />
    </div>
  );
};

export default Services;
