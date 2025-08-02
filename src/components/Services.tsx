import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Laptop,
  Smartphone,
  Tablet,
  Clock,
  Shield,
  Wrench,
  Truck,
} from "lucide-react";
import laptopRepairImg from "@/assets/laptop-repair.jpg";
import mobileRepairImg from "@/assets/mobile-repair.jpg";
import tabletRepairImg from "@/assets/tablet-repair.jpg";

interface ServicesProps {
  onBookService: () => void;
}

export const Services = ({ onBookService }: ServicesProps) => {
  const services = [
    {
      icon: Laptop,
      title: "Laptop Repair",
      image: laptopRepairImg,
      description:
        "Complete laptop repair services including screen replacement, keyboard repair, hardware upgrades, and software troubleshooting.",
      features: [
        "Screen Replacement",
        "Keyboard Repair",
        "Hardware Upgrade",
        "Virus Removal",
      ],
      price: "Starting at $49",
    },
    {
      icon: Smartphone,
      title: "Mobile Repair",
      image: mobileRepairImg,
      description:
        "Expert mobile phone repair for all brands including screen repair, battery replacement, water damage recovery, and more.",
      features: [
        "Screen Repair",
        "Battery Replacement",
        "Water Damage",
        "Camera Fix",
      ],
      price: "Starting at $29",
    },
    {
      icon: Tablet,
      title: "Tablet Repair",
      image: tabletRepairImg,
      description:
        "Professional tablet repair services for iPads and Android tablets including screen, charging port, and performance issues.",
      features: [
        "Screen Replacement",
        "Port Repair",
        "Performance Fix",
        "Data Recovery",
      ],
      price: "Starting at $39",
    },
    {
      icon: Truck,
      title: "Door-to-Door Service",
      image: null, // Will use gradient background instead
      description:
        "We come to you! Professional tech repair service at your doorstep with pickup, delivery, and on-site repairs.",
      features: [
        "Free Pickup & Delivery",
        "At-Home Repairs",
        "Flexible Scheduling",
        "Same Warranty",
      ],
      price: "Starting at $39",
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Most repairs completed within 24 hours",
    },
    {
      icon: Shield,
      title: "1-Year Warranty",
      description: "All repairs backed by comprehensive warranty",
    },
    {
      icon: Wrench,
      title: "Expert Technicians",
      description: "Certified professionals with years of experience",
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Expert Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional repair services for all your tech devices with
            guaranteed quality and fast turnaround times.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="card-service group cursor-pointer h-full">
                <div className="relative overflow-hidden rounded-lg mb-6">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <service.icon className="w-16 h-16 text-primary" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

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
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-lg font-semibold text-primary">
                    {service.price}
                  </span>
                  <Button
                    onClick={onBookService}
                    variant="outline"
                    size="sm"
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Book Now
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-all duration-300">
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Door-to-Door Highlight Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Truck className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold">Door-to-Door Service</h3>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  Can't make it to our shop? No problem! Our door-to-door
                  service brings professional tech repair right to your doorstep
                  with the same quality and warranty.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>Free pickup and delivery within 20 miles</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>
                      Flexible scheduling - early morning, evening, weekends
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>Same 1-year warranty as in-store service</span>
                  </div>
                </div>
                <Button
                  onClick={onBookService}
                  className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
                >
                  Schedule Door-to-Door Service
                </Button>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Truck className="w-16 h-16 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-2">We Come to You!</h4>
                <p className="text-muted-foreground">
                  Professional tech repair at your convenience
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
