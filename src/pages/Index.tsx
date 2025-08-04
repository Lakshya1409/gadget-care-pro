import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ServiceForm } from "@/components/ServiceForm";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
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

  // Listen for custom event from Hero component
  useEffect(() => {
    const handleOpenServiceForm = (event: CustomEvent) => {
      const { defaultServiceType } = event.detail;
      setDefaultServiceType(defaultServiceType);
      const formElement = document.getElementById("service-form");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener(
      "openServiceForm",
      handleOpenServiceForm as EventListener
    );

    return () => {
      window.removeEventListener(
        "openServiceForm",
        handleOpenServiceForm as EventListener
      );
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Best Laptop, Mobile & Tablet Repair Service in Tricity"
        description="Click All Done offers professional laptop repair, mobile repair, and tablet repair services in Chandigarh, Mohali, Panchkula. Free pick and drop service, 25+ years experience. Same day repair available."
        keywords="laptop repair Chandigarh, mobile repair Mohali, tablet repair Panchkula, computer repair Tricity, phone repair service, device repair, pick and drop service, same day repair, professional repair"
      />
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
