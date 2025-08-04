import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { config } from "@/config/site-config";
import { CallbackRequest } from "@/components/CallbackRequest";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  const features = [
    "Expert Technicians",
    "Same-Day Service",
    "High Quality Service",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Tech repair workshop"
          className="w-full h-full object-cover"
          style={{ imageRendering: "auto", backfaceVisibility: "hidden" }}
        />
        {/* Black overlay for text readability */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Floating Elements with Reduced Opacity */}
      {/* <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-12 h-12 bg-primary/20 rounded-full"
      /> */}
      {/* <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, -3, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-40 right-20 w-8 h-8 bg-accent/20 rounded-full"
      /> */}
      {/* Removed floating elements for cleaner appearance */}

      <div className="relative z-10 container mx-auto px-6 text-center h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          {/* Clean Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            <span className="text-gradient block">{config.site.tagline}</span>
          </motion.h1>

          {/* Simple Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Fast, reliable repair services for laptops, mobiles, and tablets.
            Expert technicians, professional quality.{" "}
            <span className="text-white font-bold">
              Pick and drop service available!
            </span>
          </motion.p>

          {/* Clean Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 + index * 0.1, duration: 0.4 }}
                className="flex items-center gap-2 bg-white/50 px-3 py-2 rounded-full border border-black/50"
              >
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm font-medium">{feature}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button
              onClick={() => {
                // Set pick and drop as default service type
                const formElement = document.getElementById("service-form");
                if (formElement) {
                  formElement.scrollIntoView({ behavior: "smooth" });
                }
                // Trigger the form with pick and drop pre-selected
                setTimeout(() => {
                  const event = new CustomEvent("openServiceForm", {
                    detail: { defaultServiceType: "pickAndDrop" },
                  });
                  window.dispatchEvent(event);
                }, 500);
              }}
              className="btn-pick-drop text-base px-8 py-3"
            >
              Pick and Drop Service
            </Button>
            <CallbackRequest
              variant="button"
              className="btn-callback text-neutral-600 px-8 py-3 bg-primary-foreground hover:bg-primary/90 border-primary hover:border-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
