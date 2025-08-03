import { useState, useEffect } from "react";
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
  Truck,
  Store,
  MapPin,
} from "lucide-react";
import { config } from "@/config/site-config";
import emailjs from "@emailjs/browser";

interface ServiceFormProps {
  onClose: () => void;
  defaultServiceType?: "normal" | "pickAndDrop";
}

export const ServiceForm = ({
  onClose,
  defaultServiceType = "normal",
}: ServiceFormProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serviceType, setServiceType] = useState<"normal" | "pickAndDrop">(
    defaultServiceType
  );

  // Update serviceType when defaultServiceType prop changes
  useEffect(() => {
    setServiceType(defaultServiceType);
  }, [defaultServiceType]);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    deviceType: "",
    brandModel: "",
    description: "",
    address: "",
    serviceCenter: "",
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
      // eslint-disable-next-line no-useless-escape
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

    // In-Store service center validation
    if (serviceType === "normal" && !formData.serviceCenter) {
      newErrors.serviceCenter = "Please select a location";
    }

    // Pick and Drop specific validations
    if (serviceType === "pickAndDrop") {
      if (!formData.address.trim()) {
        newErrors.address = "Address is required for pick and drop service";
      } else if (formData.address.trim().length < 10) {
        newErrors.address = "Please provide a complete address";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Send email via EmailJS
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sendEmail = async (formData: any) => {
    try {
      // EmailJS configuration from environment variables
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const userId = import.meta.env.VITE_EMAILJS_USER_ID;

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
        service_type:
          serviceType === "pickAndDrop"
            ? "Pick and Drop Service"
            : "In-Store Service",
        address: formData.address || "Not applicable",
        service_center: formData.serviceCenter || "Not applicable",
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
        address: "",
        serviceCenter: "",
      });
      setServiceType("normal");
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
            <p className="text-xl text-black max-w-2xl mx-auto">
              Get a free diagnostic and quote for your device repair. Our
              experts will review your request and contact you promptly.
            </p>
          </div>

          {/* Service Type Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="flex bg-muted rounded-lg p-1">
              <button
                type="button"
                onClick={() => setServiceType("normal")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md transition-all ${
                  serviceType === "normal"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-black hover:text-foreground"
                }`}
              >
                <Store className="w-4 h-4" />
                <span className="font-medium">In-Store Service</span>
              </button>
              <button
                type="button"
                onClick={() => setServiceType("pickAndDrop")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md transition-all ${
                  serviceType === "pickAndDrop"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-black hover:text-foreground"
                }`}
              >
                <Truck className="w-4 h-4" />
                <span className="font-medium">Pick & Drop Service</span>
              </button>
            </div>
            <p className="text-sm text-black text-center mt-3">
              {serviceType === "normal"
                ? "Visit our collection point"
                : "We'll pick up and deliver your device"}
            </p>
          </motion.div>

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
                    className="flex items-center gap-5 md:gap-3 hover:opacity-80 transition-opacity p-2 rounded-lg hover:bg-white/5"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="size-7 md:size-4 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-lg md:text-base">Phone</p>
                      <p className="text-black text-base md:text-sm break-all">
                        {config.contact.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${config.contact.email}`}
                    className="flex items-center gap-5 md:gap-3 hover:opacity-80 transition-opacity p-2 rounded-lg hover:bg-white/5"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="size-7 md:size-4 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-lg md:text-base">Email</p>
                      <p className="text-black text-base md:text-sm break-all">
                        {config.contact.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${config.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 md:gap-3 hover:opacity-80 transition-opacity p-2 rounded-lg hover:bg-white/5"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="size-7 md:size-4 text-success" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-lg md:text-base">
                        WhatsApp
                      </p>
                      <p className="text-black text-base md:text-sm break-all">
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
                <div className="space-y-2 text-base md:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="flex-shrink-0">Weekdays</span>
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
                        className={` ${errors.name ? "border-red-500" : ""}`}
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
                        className={` ${errors.contact ? "border-red-500" : ""}`}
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
                      className={` ${errors.email ? "border-red-500" : ""}`}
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
                          className={` ${
                            errors.deviceType ? "border-red-500" : ""
                          }`}
                        >
                          <SelectValue placeholder="Select device type" />
                        </SelectTrigger>
                        <SelectContent
                          position="popper"
                          side="bottom"
                          align="start"
                          className="z-[9999]"
                        >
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
                        placeholder="e.g., iPhone 13, MacBook Air"
                        className=""
                      />
                    </div>
                  </div>

                  {/* In-Store Service Center Selection */}
                  {serviceType === "normal" && (
                    <div className="space-y-2">
                      <Label htmlFor="serviceCenter">
                        Preferred Location *
                      </Label>
                      <Select
                        value={formData.serviceCenter}
                        onValueChange={(value) =>
                          handleInputChange("serviceCenter", value)
                        }
                      >
                        <SelectTrigger
                          className={` ${
                            errors.serviceCenter ? "border-red-500" : ""
                          }`}
                        >
                          <SelectValue placeholder="Select a location" />
                        </SelectTrigger>
                        <SelectContent
                          position="popper"
                          side="bottom"
                          align="start"
                          className="max-h-[300px] overflow-y-auto z-[9999]"
                          style={{
                            width: "var(--radix-select-trigger-width)",
                          }}
                        >
                          {config.location.addresses.map((center) => (
                            <SelectItem key={center.name} value={center.name}>
                              <div className="flex flex-col w-full">
                                <div className="font-medium text-base">
                                  {center.name}
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.serviceCenter && (
                        <div className="flex items-center gap-1 text-red-500 text-sm">
                          <AlertCircle className="w-3 h-3" />
                          {errors.serviceCenter}
                        </div>
                      )}

                      {/* Service Center Details and Map Button */}
                      {formData.serviceCenter && (
                        <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1">
                              <h4 className="font-medium text-sm mb-1">
                                {formData.serviceCenter}
                              </h4>
                              <p className="text-xs text-black leading-relaxed">
                                {
                                  config.location.addresses.find(
                                    (center) =>
                                      center.name === formData.serviceCenter
                                  )?.address
                                }
                              </p>
                              {config.location.addresses.find(
                                (center) =>
                                  center.name === formData.serviceCenter
                              )?.coordinates && (
                                <p className="text-xs text-black mt-1">
                                  📍{" "}
                                  {
                                    config.location.addresses.find(
                                      (center) =>
                                        center.name === formData.serviceCenter
                                    )?.coordinates
                                  }
                                </p>
                              )}
                            </div>
                            <a
                              href={
                                config.location.addresses.find(
                                  (center) =>
                                    center.name === formData.serviceCenter
                                )?.googleMapLink
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors bg-primary/10 hover:bg-primary/20 px-2 py-1 rounded"
                            >
                              <MapPin className="w-3 h-3" />
                              View Map
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Pick and Drop Specific Fields */}
                  {serviceType === "pickAndDrop" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 border-t pt-6"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="address">Pickup Address *</Label>
                        <Textarea
                          id="address"
                          value={formData.address}
                          onChange={(e) =>
                            handleInputChange("address", e.target.value)
                          }
                          placeholder="Enter your complete address for pickup..."
                          rows={3}
                          className={`text-base ${
                            errors.address ? "border-red-500" : ""
                          }`}
                        />
                        {errors.address && (
                          <div className="flex items-center gap-1 text-red-500 text-sm">
                            <AlertCircle className="w-3 h-3" />
                            {errors.address}
                          </div>
                        )}
                        <p className="text-xs text-black">
                          We provide pickup and delivery service across Tricity
                          ({config.location.serviceAreas.slice(0, 3).join(", ")}
                          ) and nearby areas.
                        </p>
                      </div>
                    </motion.div>
                  )}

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
                      className={`text-base ${
                        errors.description ? "border-red-500" : ""
                      }`}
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
                      className="btn-hero flex-1 text-base"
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
                      className="btn-secondary text-neutral-700 text-base"
                    >
                      Cancel
                    </Button>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-sm text-black">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span>
                        We typically respond within 2 hours during business
                        hours
                      </span>
                    </div>
                    <div className="text-xs text-black">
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
