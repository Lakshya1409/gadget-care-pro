import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  backgroundImage: string;
  children?: React.ReactNode;
  className?: string;
}

export const HeroSection = ({
  title,
  subtitle,
  description,
  badge,
  backgroundImage,
  children,
  className = "",
}: HeroSectionProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageError(true);
    img.src = backgroundImage;
  }, [backgroundImage]);

  return (
    <section className={`relative pt-24 pb-16 overflow-hidden ${className}`}>
      {/* Background Image with Loading State */}
      <div className="absolute inset-0 z-0">
        {!imageLoaded && !imageError && (
          <div className="w-full h-full bg-gradient-to-br from-muted/50 to-muted/30 animate-pulse" />
        )}
        {imageLoaded && (
          <img
            src={backgroundImage}
            alt="Hero background"
            className="w-full h-full object-cover transition-opacity duration-500"
            style={{
              opacity: imageLoaded ? 1 : 0,
              imageRendering: 'auto',
              backfaceVisibility: 'hidden'
            }}
          />
        )}
        {/* Subtle overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center text-white max-w-4xl mx-auto"
        >
          {badge && (
            <Badge variant="secondary" className="mb-6">
              {badge}
            </Badge>
          )}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
            {title}
            {subtitle && (
              <span className="text-gradient block">{subtitle}</span>
            )}
          </h1>
          <p className="text-xl text-white font-medium leading-relaxed max-w-2xl mx-auto mb-8 drop-shadow-lg">
            {description}
          </p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}; 