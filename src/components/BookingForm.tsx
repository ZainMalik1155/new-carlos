import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const BookingForm = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    address: "",
    date: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      await emailjs.send(
        "service_imelsbc",
        "template_d755l0o",
        formData,
        "OfqBaS4EgDju-nP-Y"
      );

      toast.success(
        "Thank you! We'll contact you shortly."
      );

      setFormData({
        first_name: "",
        last_name: "",
        phone: "",
        email: "",
        address: "",
        date: "",
        service: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        "Failed to send request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-24 bg-secondary text-secondary-foreground"
      id="book"
    >
      <div className="container max-w-3xl">
        <div className="flex items-center gap-3 mb-4 justify-center">
          <div className="w-12 h-1 bg-primary" />

          <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">
            Book Now
          </span>

          <div className="w-12 h-1 bg-primary" />
        </div>

        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-2">
          BOOK YOUR FREE{" "}
          <span className="text-primary">
            ESTIMATE
          </span>
        </h2>

        <p className="text-center mb-10 opacity-80">
          Fill out the form below and we'll
          get back to you within 24 hours.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Input
            name="first_name"
            placeholder="First Name *"
            required
            value={formData.first_name}
            onChange={handleChange}
            className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
          />

          <Input
            name="last_name"
            placeholder="Last Name *"
            required
            value={formData.last_name}
            onChange={handleChange}
            className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
          />

          <Input
            name="phone"
            type="tel"
            placeholder="Phone *"
            required
            value={formData.phone}
            onChange={handleChange}
            className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
          />

          <Input
            name="email"
            type="email"
            placeholder="Email *"
            required
            value={formData.email}
            onChange={handleChange}
            className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
          />

          <Input
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="sm:col-span-2 bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
          />

          <Input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground h-12"
          />

          <Input
            name="service"
            placeholder="Service Needed"
            value={formData.service}
            onChange={handleChange}
            className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
          />

          <Textarea
            name="message"
            placeholder="Tell us about your roofing needs..."
            value={formData.message}
            onChange={handleChange}
            className="sm:col-span-2 bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 min-h-[120px]"
          />

          <div className="sm:col-span-2">
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground font-heading text-lg tracking-wide hover:bg-accent py-6"
            >
              {loading
                ? "SENDING..."
                : "GET YOUR FREE QUOTE"}{" "}
              {!loading && (
                <ArrowRight className="ml-2 w-5 h-5" />
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;