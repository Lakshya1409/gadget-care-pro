import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ServiceForm } from "@/components/ServiceForm";
import { Footer } from "@/components/Footer";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const Index = () => {
  useScrollToTop();
  const [showServiceForm, setShowServiceForm] = useState(false);

  const handleGetStarted = () => {
    const formElement = document.getElementById("service-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookService = () => {
    const formElement = document.getElementById("service-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCloseForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onGetStarted={handleGetStarted} />
      <Hero onGetStarted={handleGetStarted} />
      <Services onBookService={handleBookService} />
      <ServiceForm onClose={handleCloseForm} />
      <Footer />
    </div>
  );
};

export default Index;
