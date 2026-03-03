import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";
import { useSubmitContactMessage } from "../hooks/useQueries";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useSubmitContactMessage();

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    try {
      await submitMutation.mutateAsync({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
      toast.success("Message sent. We'll be in touch.");
    } catch {
      toast.error("Could not send message. Please try again.");
    }
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs tracking-brand uppercase text-muted-foreground mb-3">
            Get in Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight max-w-lg">
            We'd love to{" "}
            <em className="font-display not-italic text-muted-foreground">
              hear
            </em>{" "}
            from you.
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12"
                data-ocid="contact.success_state"
              >
                <div className="w-10 h-10 border border-border rounded-sm flex items-center justify-center mb-6">
                  <Mail className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-semibold mb-3">
                  Message received.
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                  Thank you for reaching out. Our team will respond to your
                  message within 1–2 business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name */}
                <div>
                  <Label
                    htmlFor="contact-name"
                    className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                  >
                    Your Name
                  </Label>
                  <Input
                    id="contact-name"
                    type="text"
                    placeholder="Jane Smith"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className={`rounded-sm h-11 ${errors.name ? "border-destructive" : ""}`}
                    data-ocid="contact.name_input"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <Label
                    htmlFor="contact-email"
                    className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className={`rounded-sm h-11 ${errors.email ? "border-destructive" : ""}`}
                    data-ocid="contact.email_input"
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <Label
                    htmlFor="contact-message"
                    className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="How can we help you?"
                    rows={6}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className={`rounded-sm resize-none ${errors.message ? "border-destructive" : ""}`}
                    data-ocid="contact.message_textarea"
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full rounded-sm bg-foreground text-background hover:bg-foreground/90 h-11 text-sm font-medium"
                  data-ocid="contact.submit_button"
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-4 font-medium">
                Email
              </p>
              <a
                href="mailto:Shawnsaiborne@gmail.com"
                className="flex items-center gap-2 text-sm hover:text-muted-foreground transition-colors"
              >
                <Mail className="w-4 h-4 text-muted-foreground" />
                Shawnsaiborne@gmail.com
              </a>
              <p className="text-xs text-muted-foreground mt-2 ml-6">
                Orders & notifications sent here
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-4 font-medium">
                Location
              </p>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <span>Singapore</span>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-4 font-medium">
                Follow
              </p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/wishlistsg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @wishlistsg"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <SiInstagram className="w-4 h-4" />
                  @wishlistsg
                </a>
                <a
                  href="https://x.com/wishlistsg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X @wishlistsg"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <SiX className="w-4 h-4" />
                  @wishlistsg
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-4 font-medium">
                Owner
              </p>
              <p className="text-sm">Kento Wong Lee</p>
            </div>

            <div className="bg-wishlist-cream rounded-sm p-5">
              <p className="text-xs font-medium mb-1">Response time</p>
              <p className="text-xs text-muted-foreground">
                We typically respond within 1–2 business days. For urgent
                matters, email us directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
