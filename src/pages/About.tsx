import { useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Clock, Shield, Wrench, Zap } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { config } from "@/config/site-config";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/about-us-hero.jpg";

const About = () => {
  useScrollToTop();

  // Additional scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/services");
    // Scroll to form after navigation
    setTimeout(() => {
      const formElement = document.getElementById("service-form");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const stats = [
    {
      number: config.business.experience.years,
      label: config.business.experience.label,
      icon: Clock,
    },
    {
      number: config.business.stats.devicesRepaired,
      label: "Devices Repaired",
      icon: Wrench,
    },
    {
      number: config.business.stats.successRate,
      label: "Success Rate",
      icon: Award,
    },
    {
      number: config.business.stats.supportHours,
      label: "Support Available",
      icon: Shield,
    },
  ];

  const values = [
    {
      icon: Zap,
      title: "Fast & Reliable",
      description:
        "We understand your time is valuable. Most repairs completed within 24 hours.",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: `All repairs come with our comprehensive ${config.business.warranty.duration} warranty for your peace of mind.`,
    },
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Our certified technicians have years of experience with all major brands and models.",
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
              About {config.site.name}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Trusted Tech Repair
              <span className="text-gradient block">Experts Since 2014</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              We've been serving the community with professional, reliable tech
              repair services for over a decade. Our mission is simple: get your
              devices working perfectly, fast.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  {config.site.name} was founded with a simple mission: to
                  provide honest, reliable, and fast tech repair services to our
                  community. What started as a small local shop has grown into a
                  trusted name in tech repair.
                </p>
                <p>
                  Our team of certified technicians has repaired thousands of
                  devices, from the latest smartphones to vintage laptops. We
                  stay up-to-date with the latest technology and repair
                  techniques to ensure we can fix any device that comes through
                  our doors.
                </p>
                <p>
                  We believe in transparency, fair pricing, and treating every
                  customer's device as if it were our own. That's why we offer
                  free diagnostics, upfront pricing, and a comprehensive
                  warranty on all our work.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className="p-6 card-service h-full">
                    <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Meet Our <span className="text-gradient">Expert Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our certified technicians bring years of experience and passion
              for technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {config.business.team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-6 text-center card-service">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {member.experience}
                  </p>
                  <div className="space-y-1">
                    <Badge variant="secondary" className="text-xs">
                      {member.specialization}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;
