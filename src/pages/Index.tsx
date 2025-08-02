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

  const handleBookService = () => {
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

  return (
    <div className="min-h-screen bg-background">
      <Header onGetStarted={handleGetStarted} />
      <Hero onGetStarted={handleGetStarted} />
      <Services
        onBookService={handleBookService}
        onPickAndDropService={handlePickAndDropService}
      />
      <ServiceForm
        onClose={handleCloseForm}
        defaultServiceType={defaultServiceType}
      />
      <Footer />
    </div>
  );
};

export default Index;
