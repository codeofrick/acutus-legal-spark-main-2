import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { submitConsultation } from "@/services/consultationService";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [30, -20]);
  const contentY = useTransform(scrollYProgress, [0, 1], [40, -10]);

  return (
    <section ref={sectionRef} id="contact" className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">Start a Conversation</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-5">
            Ready When You Are
          </h2>
          <p className="text-muted-foreground">
            Tell us what you're working on — we'll get back to you within one business day.
          </p>
        </motion.div>

        <motion.div style={{ y: contentY }} className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-5"
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              const form = e.currentTarget;
              const fd = new FormData(form);
              try {
                await submitConsultation({
                  fullName: fd.get("fullName") as string,
                  email: fd.get("email") as string,
                  phone: (fd.get("phone") as string) || undefined,
                  company: (fd.get("company") as string) || undefined,
                  message: fd.get("message") as string,
                });
                setSubmitted(true);
              } catch {
                toast({
                  title: "Something went wrong",
                  description: "Please try again or contact us directly.",
                  variant: "destructive",
                });
              } finally {
                setLoading(false);
              }
            }}
          >
            {submitted ? (
              <div className="p-8 rounded-xl bg-sage-light text-center">
                <p className="text-sage font-semibold text-lg">Thank you!</p>
                <p className="text-sm text-muted-foreground mt-2">We'll be in touch shortly.</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sage text-sm font-semibold underline underline-offset-4 hover:opacity-80"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required name="fullName" placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40" />
                  <input required name="email" type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="phone" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40" />
                  <input name="company" placeholder="Company / Organization" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40" />
                </div>
                <textarea required name="message" rows={4} placeholder="Tell us about your legal needs..." className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 resize-none" />
                <button type="submit" disabled={loading} className="w-full sm:w-auto px-8 py-3 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </>
            )}
          </motion.form>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-sage-light flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-sage" />
              </div>
              <div>
                <p className="font-semibold text-navy text-sm">Email</p>
                <p className="text-muted-foreground text-sm">hello@acutuslaw.com</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-sage-light flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-sage" />
              </div>
              <div>
                <p className="font-semibold text-navy text-sm">Phone</p>
                <p className="text-muted-foreground text-sm">08163781720</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-sage-light flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-sage" />
              </div>
              <div>
                <p className="font-semibold text-navy text-sm">Office</p>
                <p className="text-muted-foreground text-sm">
                  20, Raufu Odebiyi Street, Lagos
                </p>
              </div>
            </div>

            {/* Client portal hint */}
            <div className="mt-8 p-5 rounded-xl border border-dashed border-sage/30 bg-sage-light/50 text-center">
              <p className="text-sm font-semibold text-navy">Client Portal</p>
              <p className="text-xs text-muted-foreground mt-1 mb-3">Access your documents and case updates</p>
              <button className="px-5 py-2 rounded-lg border border-sage text-sage text-sm font-semibold hover:bg-sage hover:text-accent-foreground transition-colors">
                Login (Coming Soon)
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
