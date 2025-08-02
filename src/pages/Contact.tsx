import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Navigation,
  Car,
  Shield
} from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.8]);

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      primary: "(555) 123-TECH",
      secondary: "24/7 Emergency Support",
      description: "Speak directly with our support team",
      color: "primary",
      action: "Call Now"
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      primary: "(555) 123-TECH",
      secondary: "Quick Response",
      description: "Send us a message for instant support",
      color: "success",
      action: "Message"
    },
    {
      icon: Mail,
      title: "Email",
      primary: "repair@techfixpro.com",
      secondary: "Response within 2 hours",
      description: "Send detailed information about your device",
      color: "accent",
      action: "Send Email"
    }
  ];

  const locationInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      details: ["123 Tech Street", "Downtown District", "City, State 12345"]
    },
    {
      icon: Car,
      title: "Parking",
      details: ["Free customer parking", "Accessible entrance", "Drop-off available"]
    },
    {
      icon: Navigation,
      title: "Directions",
      details: ["Near City Mall", "Bus route 15, 22", "Metro: Tech Station"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <motion.div
          ref={ref}
          style={{ y, opacity }}
          className="container mx-auto px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="secondary" className="mb-6">
              Get In Touch
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Contact
              <span className="text-gradient block">
                TechFix Pro
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Ready to get your device fixed? Reach out to us through any of these convenient methods. 
              We're here to help 24/7.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Choose Your <span className="text-gradient">Preferred Method</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Multiple ways to reach us for your convenience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 text-center card-service group">
                  <div className={`w-16 h-16 bg-gradient-${method.color === 'primary' ? 'primary' : method.color === 'success' ? 'accent' : 'primary'} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300`}>
                    <method.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{method.title}</h3>
                  <p className="text-lg font-semibold text-primary mb-2">
                    {method.primary}
                  </p>
                  <p className="text-sm text-success font-medium mb-4">
                    {method.secondary}
                  </p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {method.description}
                  </p>
                  <Button 
                    className="w-full bg-gradient-primary text-white hover:shadow-glow transition-all duration-300"
                  >
                    {method.action}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Location Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Visit Our Store
              </h2>
              
              <div className="space-y-6">
                {locationInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, i) => (
                          <p key={i} className="text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8"
              >
                <Button className="bg-gradient-primary text-white px-8 py-3 text-lg hover:shadow-glow transition-all duration-300">
                  Get Directions
                </Button>
              </motion.div>
            </motion.div>

            {/* Hours & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Card className="p-8 bg-gradient-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">Business Hours</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
                    { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
                    { day: "Sunday", hours: "12:00 PM - 5:00 PM" }
                  ].map((schedule, index) => (
                    <div key={schedule.day} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                      <span className="font-medium">{schedule.day}</span>
                      <span className="text-primary font-semibold">{schedule.hours}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-success/10 rounded-lg border border-success/20">
                  <div className="flex items-center gap-2 text-success">
                    <Shield className="w-5 h-5" />
                    <span className="font-semibold">Emergency Service Available</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    24/7 emergency repair services for critical business devices
                  </p>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-card">
                <h3 className="text-xl font-bold mb-4">What to Bring</h3>
                <ul className="space-y-3">
                  {[
                    "Your device and any accessories",
                    "Power adapter/charger if available", 
                    "Valid ID for device verification",
                    "Any warranty documentation"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Find Us <span className="text-gradient">Easily</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-card rounded-3xl p-8 text-center border border-border/50"
          >
            <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Interactive Map</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Our store is conveniently located in the heart of downtown, easily accessible by car or public transport.
            </p>
            <Button className="bg-gradient-primary text-white px-8 py-3">
              View on Google Maps
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;