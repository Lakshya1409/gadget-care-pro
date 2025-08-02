import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  Send,
  CheckCircle,
  Mail,
  Phone,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { config } from "@/config/site-config";
import emailjs from "@emailjs/browser";

interface ServiceFormProps {
  onClose: () => void;
}

export const ServiceForm = ({ onClose }: ServiceFormProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    deviceType: "",
    brandModel: "",
    description: "",
  });

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Contact validation
    if (!formData.contact.trim()) {
      newErrors.contact = "Contact number is required";
    } else if (
      !/^[\+]?[1-9][\d]{0,15}$/.test(formData.contact.replace(/\s/g, ""))
    ) {
      newErrors.contact = "Please enter a valid phone number";
    }

    // Email validation (optional but if provided, must be valid)
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Device type validation
    if (!formData.deviceType) {
      newErrors.deviceType = "Please select a device type";
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Send email via EmailJS
  const sendEmail = async (formData: any) => {
    try {
      // EmailJS configuration
      const serviceId = "service_sturjxf"; // Your EmailJS service ID
      const templateId = "template_xwhofyo"; // Your EmailJS template ID
      const userId = "z1Q27BbZdMW7COzTC"; // Your EmailJS public key

      const templateParams = {
        name: formData.name,
        time: new Date().toLocaleString(),
        to_email: config.contact.email,
        from_name: formData.name,
        from_email: formData.email || "Not provided",
        contact_number: formData.contact,
        device_type: formData.deviceType,
        brand_model: formData.brandModel || "Not specified",
        description: formData.description,
        submitted_at: new Date().toLocaleString(),
        company_name: config.site.name,
        company_tagline: config.site.tagline,
      };

      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, templateParams, userId);

      console.log("Email sent successfully!");
    } catch (error) {
      console.error("Email sending failed:", error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email
      await sendEmail(formData);

      toast({
        title: "Request Submitted Successfully!",
        description:
          "We'll contact you within 24 hours to confirm your service appointment.",
      });

      // Reset form
      setFormData({
        name: "",
        contact: "",
        email: "",
        deviceType: "",
        brandModel: "",
        description: "",
      });
      setErrors({});

      // Close form after successful submission
      setTimeout(onClose, 2000);
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section
      id="service-form"
      className="py-20 bg-gradient-to-br from-background via-muted/20 to-background"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Request <span className="text-gradient">Service Quote</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get a free diagnostic and quote for your device repair. Our
              experts will review your request and contact you promptly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <Card className="p-4 sm:p-6 bg-gradient-card">
                <h3 className="text-lg sm:text-xl font-semibold mb-4">
                  Contact Information
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  <a
                    href={`tel:${config.contact.phone}`}
                    className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity p-2 rounded-lg hover:bg-white/5"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm sm:text-base">Phone</p>
                      <p className="text-muted-foreground text-xs sm:text-sm break-all">
                        {config.contact.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${config.contact.email}`}
                    className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity p-2 rounded-lg hover:bg-white/5"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm sm:text-base">Email</p>
                      <p className="text-muted-foreground text-xs sm:text-sm break-all">
                        {config.contact.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${config.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity p-2 rounded-lg hover:bg-white/5"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-success" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm sm:text-base">
                        WhatsApp
                      </p>
                      <p className="text-muted-foreground text-xs sm:text-sm break-all">
                        {config.contact.phone}
                      </p>
                    </div>
                  </a>
                </div>
              </Card>

              <Card className="p-4 sm:p-6 bg-gradient-card">
                <h3 className="text-lg sm:text-xl font-semibold mb-4">
                  Service Hours
                </h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="flex-shrink-0">Monday - Friday</span>
                    <span className="font-medium text-right ml-2">
                      {config.contact.businessHours.weekdays}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex-shrink-0">Saturday</span>
                    <span className="font-medium text-right ml-2">
                      {config.contact.businessHours.saturday}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex-shrink-0">Sunday</span>
                    <span className="font-medium text-right ml-2">
                      {config.contact.businessHours.sunday}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <Card className="p-8 bg-gradient-card">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder="Enter your full name"
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && (
                        <div className="flex items-center gap-1 text-red-500 text-sm">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact">Contact Number *</Label>
                      <Input
                        id="contact"
                        type="tel"
                        value={formData.contact}
                        onChange={(e) =>
                          handleInputChange("contact", e.target.value)
                        }
                        placeholder="Enter your phone number"
                        className={errors.contact ? "border-red-500" : ""}
                      />
                      {errors.contact && (
                        <div className="flex items-center gap-1 text-red-500 text-sm">
                          <AlertCircle className="w-3 h-3" />
                          {errors.contact}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder="Enter your email address"
                      className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && (
                      <div className="flex items-center gap-1 text-red-500 text-sm">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="deviceType">Device Type *</Label>
                      <Select
                        value={formData.deviceType}
                        onValueChange={(value) =>
                          handleInputChange("deviceType", value)
                        }
                      >
                        <SelectTrigger
                          className={errors.deviceType ? "border-red-500" : ""}
                        >
                          <SelectValue placeholder="Select device type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="laptop">Laptop</SelectItem>
                          <SelectItem value="mobile">Mobile Phone</SelectItem>
                          <SelectItem value="tablet">Tablet</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.deviceType && (
                        <div className="flex items-center gap-1 text-red-500 text-sm">
                          <AlertCircle className="w-3 h-3" />
                          {errors.deviceType}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="brandModel">Device Brand & Model</Label>
                      <Input
                        id="brandModel"
                        value={formData.brandModel}
                        onChange={(e) =>
                          handleInputChange("brandModel", e.target.value)
                        }
                        placeholder="e.g., iPhone 13, MacBook Pro M1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description of Issue *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) =>
                        handleInputChange("description", e.target.value)
                      }
                      placeholder="Please describe the problem with your device in detail..."
                      rows={4}
                      className={errors.description ? "border-red-500" : ""}
                    />
                    {errors.description && (
                      <div className="flex items-center gap-1 text-red-500 text-sm">
                        <AlertCircle className="w-3 h-3" />
                        {errors.description}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-hero flex-1"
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
                          <Send className="w-4 h-4 mr-2" />
                          Submit Request
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={onClose}
                      disabled={isSubmitting}
                      className="btn-secondary text-neutral-700"
                    >
                      Cancel
                    </Button>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span>
                        We typically respond within 2 hours during business
                        hours
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Your information is secure and will only be used to
                      contact you regarding your service request.
                    </div>
                  </div>
                </form>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
