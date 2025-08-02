import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Truck,
  Home,
  Clock,
  Shield,
  MapPin,
  Phone,
  CheckCircle,
  Star,
  Users,
  Zap,
  Calendar,
  CreditCard,
  Wrench,
  Package,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceForm } from "@/components/ServiceForm";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const DoorToDoor = () => {
  useScrollToTop();

  const handleGetStarted = () => {
    const formElement = document.getElementById("service-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCloseForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const serviceFeatures = [
    {
      icon: Truck,
      title: "Free Pickup & Delivery",
      description:
        "We come to you! Free pickup and delivery within our 20-mile service area.",
    },
    {
      icon: Home,
      title: "At-Home Repairs",
      description:
        "Many repairs can be completed right at your doorstep for maximum convenience.",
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
      description:
        "All door-to-door services come with the same 1-year warranty as in-store repairs.",
    },
    {
      icon: Wrench,
      title: "Mobile Workshop",
      description:
        "Our technicians are fully equipped with tools and parts for on-site repairs.",
    },
    {
      icon: Package,
      title: "Secure Transport",
      description:
        "For complex repairs, we safely transport your device to our workshop and back.",
    },
  ];

  const serviceAreas = [
    "Downtown Area",
    "North Suburbs",
    "South Suburbs",
    "East District",
    "West District",
    "Airport Area",
  ];

  const pricing = [
    {
      service: "Mobile Screen Repair",
      inStore: "$29",
      doorToDoor: "$39",
      savings: "Same quality, just $10 more for convenience",
    },
    {
      service: "Laptop Screen Replacement",
      inStore: "$49",
      doorToDoor: "$59",
      savings: "Only $10 extra for pickup and delivery",
    },
    {
      service: "Battery Replacement",
      inStore: "$19",
      doorToDoor: "$29",
      savings: "Minimal cost for maximum convenience",
    },
    {
      service: "Virus Removal",
      inStore: "$39",
      doorToDoor: "$49",
      savings: "We come to you for software issues",
    },
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      rating: 5,
      text: "Amazing service! The technician came to my office and fixed my laptop screen in under an hour. So convenient!",
      location: "Downtown",
    },
    {
      name: "Mike R.",
      rating: 5,
      text: "Door-to-door service saved me so much time. They picked up my phone in the morning and returned it fixed by evening.",
      location: "North Suburbs",
    },
    {
      name: "Lisa K.",
      rating: 5,
      text: "Professional, punctual, and the repair was perfect. Will definitely use their door-to-door service again!",
      location: "South Suburbs",
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "Book Your Service",
      description: "Call us or book online, choose your preferred time slot",
    },
    {
      step: "2",
      title: "We Come to You",
      description:
        "Our technician arrives at your location with all necessary tools",
    },
    {
      step: "3",
      title: "Quick Assessment",
      description: "We diagnose the issue and provide an upfront quote",
    },
    {
      step: "4",
      title: "Repair & Return",
      description:
        "Complete the repair on-site or transport to workshop if needed",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header onGetStarted={handleGetStarted} />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="secondary" className="mb-6">
              Door-to-Door Service
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              We Come to
              <span className="text-gradient block">You!</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              Can't make it to our shop? No problem! Our door-to-door service
              brings professional tech repair right to your doorstep with the
              same quality and warranty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
              >
                Schedule Door-to-Door Service
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 rounded-lg font-medium"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call: (555) 123-TECH
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Features */}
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
              Why Choose <span className="text-gradient">Door-to-Door</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the ultimate convenience with our professional mobile
              repair service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 card-service h-full group">
                  <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mb-4 group-hover:shadow-glow transition-all duration-300">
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
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Service <span className="text-gradient">Areas</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We provide door-to-door service within a 20-mile radius of our
                main location. Check if your area is covered!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {serviceAreas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="font-medium">{area}</span>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-medium">Available 7 days a week</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    Flexible scheduling: 8 AM - 8 PM
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    Multiple payment options accepted
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <Card className="p-8 card-service">
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Service Coverage Map
                </h3>
                <div className="relative w-full h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold mb-2">20-Mile Radius</p>
                    <p className="text-muted-foreground">
                      From our main location
                    </p>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline" className="w-full">
                    Check Your Address
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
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
              Transparent <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how our door-to-door service compares to in-store pricing.
              Minimal extra cost for maximum convenience.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8 card-service">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center mb-6 font-semibold text-lg">
                <div>Service</div>
                <div>In-Store</div>
                <div>Door-to-Door</div>
                <div>Difference</div>
              </div>
              <div className="space-y-4">
                {pricing.map((item, index) => (
                  <motion.div
                    key={item.service}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center p-4 rounded-lg bg-muted/30"
                  >
                    <div className="font-medium">{item.service}</div>
                    <div className="text-lg font-semibold text-primary">
                      {item.inStore}
                    </div>
                    <div className="text-lg font-semibold text-secondary">
                      {item.doorToDoor}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {item.savings}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Simple 4-step process to get your device repaired at your
              convenience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              What Our <span className="text-gradient">Customers Say</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it - hear from customers who've used
              our door-to-door service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-6 card-service h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{testimonial.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.location}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for Convenient Tech Repair?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book your door-to-door service today and experience the ultimate
              convenience in tech repair. We come to you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
              >
                Schedule Door-to-Door Service
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 rounded-lg font-medium"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call: (555) 123-TECH
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <ServiceForm onClose={handleCloseForm} />
      <Footer />
    </div>
  );
};

export default DoorToDoor;
