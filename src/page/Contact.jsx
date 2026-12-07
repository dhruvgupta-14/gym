import { useCallback, useState } from "react";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import image from "@/assets/tsgBackground.jpg";
import { Button } from "@/components/ui/button";
import Layout from "@/shared/Layout";
import Reveal from "@/shared/Reveal";
import Toast from "@/shared/Toast";

// Update these with the real contact details.
const CONTACT = {
  email: "dhruvpahariya692@gmail.com",
  phone: "1234567890",
  hours: "5 PM – 12 AM",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Technology+Students+Gymkhana+IIT+Kharagpur",
};

const contactCards = [
  {
    icon: Mail,
    title: "Chat to us",
    text: "Our friendly team is here to help.",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: MapPin,
    title: "Visit us",
    text: "Drop by the Gymkhana and meet us in person.",
    value: "Technology Students' Gymkhana",
    href: CONTACT.mapUrl,
    external: true,
  },
  {
    icon: Phone,
    title: "Call us",
    text: CONTACT.hours,
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone}`,
  },
];

const fields = [
  { type: "text", name: "name", label: "Full name", autoComplete: "name" },
  { type: "email", name: "email", label: "Email", autoComplete: "email" },
  { type: "tel", name: "phone", label: "Mobile (10 digits)", pattern: "[0-9]{10}", autoComplete: "tel" },
];

const FloatingField = ({ as: Tag = "input", label, name, ...props }) => (
  <div className="relative">
    <Tag
      id={name}
      name={name}
      placeholder=" "
      required
      className="peer block w-full resize-none rounded-lg border border-input bg-background px-3.5 pb-2.5 pt-5 text-sm outline-none transition-all duration-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
      {...props}
    />
    <label
      htmlFor={name}
      className="pointer-events-none absolute left-3.5 top-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-brand-500"
    >
      {label}
    </label>
  </div>
);

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    // No backend yet — simulate a request.
    setTimeout(() => {
      setSending(false);
      form.reset();
      setToast("Thanks for reaching out! We'll get back to you soon.");
    }, 900);
  };

  return (
    <Layout
      title="Contact"
      subtitle="Tell us more about yourself and what you've got in mind."
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Contact" }]}
    >
      <section className="relative isolate overflow-hidden py-14 md:py-20">
        <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-background/85 backdrop-blur-sm dark:bg-background/90" />

        <div className="container grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.3fr]">
          {/* Info cards */}
          <div className="flex flex-col gap-4">
            {contactCards.map(({ icon: Icon, title, text, value, href, external }, i) => (
              <Reveal key={title} direction="left" delay={i * 120}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="card-surface group flex items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/10"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="text-sm text-muted-foreground">{text}</p>
                    <p className="mt-1 truncate font-semibold text-brand-600 dark:text-brand-400">{value}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Form */}
          <Reveal direction="right" delay={150}>
            <form onSubmit={handleSubmit} className="card-surface flex flex-col gap-4 p-6 shadow-xl sm:p-8">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Send us a message</h2>
                <p className="mt-1 text-sm text-muted-foreground">We usually reply within a day.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((f, i) => (
                  <div key={f.name} className={i === 0 ? "sm:col-span-2" : undefined}>
                    <FloatingField {...f} />
                  </div>
                ))}
              </div>
              <FloatingField as="textarea" name="message" label="Your message" rows={5} />
              <Button
                type="submit"
                size="lg"
                disabled={sending}
                className="group mt-2 h-12 rounded-xl text-base font-semibold shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5"
              >
                {sending ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>

      <Toast message={toast} onClose={closeToast} />
    </Layout>
  );
};

export default Contact;
