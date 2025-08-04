import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone } from "lucide-react";
import { config } from "@/config/site-config";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

interface CallbackRequestProps {
  variant?: "button" | "text";
  className?: string;
  children?: React.ReactNode;
}

export const CallbackRequest = ({
  variant = "button",
  className = "",
  children,
}: CallbackRequestProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [contact, setContact] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate contact number
    if (!contact.trim()) {
      setError("Contact number is required");
      return;
    }

    if (!/^[+]?[1-9][\d]{0,15}$/.test(contact.replace(/\s/g, ""))) {
      setError("Please enter a valid phone number");
      return;
    }

    setIsSubmitting(true);

    try {
      // EmailJS configuration from environment variables
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const userId = import.meta.env.VITE_EMAILJS_USER_ID;

      const templateParams = {
        name: "Callback",
        time: new Date().toLocaleString(),
        to_email: config.contact.email,
        from_name: "Callback Request",
        from_email: "Not applicable",
        contact_number: contact,
        device_type: "Callback Request",
        brand_model: "Not specified",
        description: "User requested a callback",
        service_type: "Callback",
        address: "Not applicable",
        service_center: "Not applicable",
        submitted_at: new Date().toLocaleString(),
        company_name: config.site.name,
        company_tagline: config.site.tagline,
      };

      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, templateParams, userId);

      toast({
        title: "Callback Request Submitted!",
        description:
          "We'll call you back within 2 hours during business hours.",
      });

      // Reset form and close dialog
      setContact("");
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        title: "Request Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderTrigger = () => {
    if (children) {
      return (
        <div onClick={() => setIsDialogOpen(true)} className={className}>
          {children}
        </div>
      );
    }

    if (variant === "text") {
      return (
        <button
          onClick={() => setIsDialogOpen(true)}
          className={`flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium ${className}`}
        >
          <Phone className="w-4 h-4" />
          <span>Request Callback</span>
        </button>
      );
    }

    return (
      <Button
        onClick={() => setIsDialogOpen(true)}
        variant="outline"
        className={`flex items-center gap-2 ${className}`}
      >
        <Phone className="w-4 h-4" />
        <span>Request Callback</span>
      </Button>
    );
  };

  return (
    <>
      {renderTrigger()}

      {/* Callback Request Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">
              Request a Callback
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="callback-contact">Contact Number *</Label>
              <Input
                id="callback-contact"
                type="tel"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter your phone number"
                className={error ? "border-red-500" : ""}
              />
              {error && (
                <div className="flex items-center gap-1 text-red-500 text-sm">
                  <span>{error}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-gradient-primary text-white"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Phone className="w-4 h-4 mr-2" />
                    Request Callback
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>

            <div className="text-center text-sm text-black">
              <p>We'll call you back within 2 hours during business hours.</p>
              <p className="mt-1">
                Business Hours: {config.contact.businessHours.weekdays}
              </p>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
