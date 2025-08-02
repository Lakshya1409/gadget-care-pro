import { useEffect } from "react";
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
import { config } from "@/config/site-config";
import heroBg from "@/assets/door-to-door.jpg";

const PickAndDrop = () => {
  useScrollToTop();

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  }, []);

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
      description: `We come to you! Free pickup and delivery in ${config.location.serviceAreas
        .slice(0, 3)
        .join(", ")} and nearby areas.`,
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
      description: `All pick and drop services come with the same ${config.business.warranty.duration} warranty as in-store repairs.`,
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

  const serviceAreas = config.location.serviceAreas;

  const testimonials = [
    {
      name: config.business.team[0].name,
      rating: 5,
      comment:
        "बहुत अच्छी सर्विस! मेरे लैपटॉप को उठाया और उसी दिन ठीक करके वापस लाया। टेक्निशियन बहुत प्रोफेशनल था।",
      location: config.location.serviceAreas[0],
    },
    {
      name: config.business.team[1].name,
      rating: 5,
      comment:
        "Perfect timing and excellent work. My iPhone screen replacement was done quickly and the quality is amazing. Will definitely use again!",
      location: config.location.serviceAreas[1],
    },
    {
      name: config.business.team[2].name,
      rating: 5,
      comment:
        "Very reliable service. They came to my home and fixed my tablet charging issue. The technician was knowledgeable and courteous.",
      location: config.location.serviceAreas[2],
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "Book Appointment",
      description: "Call or book online. Choose your preferred time slot.",
      icon: Calendar,
    },
    {
      step: "2",
      title: "We Pick Up",
      description:
        "Our technician arrives at your location to collect your device.",
      icon: Truck,
    },
    {
      step: "3",
      title: "Professional Repair",
      description:
        "We repair your device using quality parts and expert skills.",
      icon: Wrench,
    },
    {
      step: "4",
      title: "Quick Delivery",
      description: "We return your fully repaired device to your doorstep.",
      icon: Package,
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
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="secondary" className="mb-6">
              Pick and Drop Service
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              We Come to <span className="text-gradient">You!</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Can't make it to our shop? No problem! Our convenient pick and
              drop service brings professional tech repair right to your
              doorstep. Save time and hassle with our mobile repair solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                className="btn-hero text-base px-8 py-3"
              >
                Book Pick and Drop Service
              </Button>
              <Button
                variant="outline"
                className="text-base px-8 py-3"
                onClick={() => {
                  const serviceAreasSection =
                    document.getElementById("service-areas");
                  if (serviceAreasSection) {
                    const headerHeight = 80; // Approximate header height
                    const elementPosition =
                      serviceAreasSection.offsetTop - headerHeight;
                    window.scrollTo({
                      top: elementPosition,
                      behavior: "smooth",
                    });
                  }
                }}
              >
                View Service Areas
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
              Why Choose Our{" "}
              <span className="text-gradient">Pick and Drop</span> Service?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the ultimate convenience with our professional mobile
              repair service designed to fit your busy lifestyle.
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
                <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="service-areas" className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Service <span className="text-gradient">Areas</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We provide pick and drop service across the Tricity (
              {config.location.serviceAreas.slice(0, 3).join(", ")}) and nearby
              areas including {config.location.serviceAreas.slice(3).join(", ")}
              . Our technicians are fully equipped to handle all types of device
              repairs at your doorstep.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {serviceAreas.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="p-4 text-center hover:shadow-md transition-shadow">
                  <MapPin className="w-6 h-6 text-primary mx-auto mb-2" />
                  <span className="font-medium text-sm">{area}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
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
              How Our <span className="text-gradient">Pick and Drop</span> Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Simple, convenient, and professional - here's how our service
              works from start to finish.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">
                    {step.step}
                  </span>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              What Our <span className="text-gradient">Customers</span> Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it - hear from satisfied customers
              who've experienced our pick and drop service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-muted/20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for <span className="text-gradient">Convenient</span>{" "}
              Repair?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Book your pick and drop service today and experience the ultimate
              convenience in tech repair. Our team is ready to come to you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                className="btn-hero text-base px-8 py-3"
              >
                Book Pick and Drop Service
              </Button>
              <Button
                variant="outline"
                className="text-base px-8 py-3"
                onClick={() => {
                  const formElement = document.getElementById("service-form");
                  if (formElement) {
                    formElement.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <ServiceForm onClose={handleCloseForm} defaultServiceType="pickAndDrop" />
      <Footer />
    </div>
  );
};

export default PickAndDrop;
