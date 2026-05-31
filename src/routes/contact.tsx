import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(30),
  service: z.string().min(1),
  country: z.string().min(1),
  message: z.string().trim().min(10).max(1000),
});

const services = ["Finance & Accounting", "Taxation", "Corporate Compliance", "Paralegal Services"];
const countries = ["India", "UAE", "Saudi Arabia (KSA)", "USA", "Other"];
const web3FormsAccessKey = (import.meta.env.VITE_WEB3FORMS_KEY ?? "").trim();
const web3FormsAccessKeyPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resultMessage, setResultMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      const flat: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        flat[i.path[0] as string] = i.message;
      });
      setErrors(flat);
      setStatus("err");
      return;
    }
    setErrors({});
    setStatus("loading");

      if (!web3FormsAccessKey || !web3FormsAccessKeyPattern.test(web3FormsAccessKey)) {
        setStatus("err");
        setResultMessage("Configuration error: Web3Forms access key is missing or invalid.");
        return;
      }

      const formData = new FormData(e.currentTarget);
      formData.set("access_key", web3FormsAccessKey);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });


        const responseData = await response.json();

        if (responseData.success) {
        setStatus("ok");
        setResultMessage(
            "Thanks! We've received your request and will respond within one business day."
        );

        form.reset();
        } else {
        setStatus("err");
        setResultMessage(responseData.message || "Something went wrong. Please try again.");
      }
  }

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's talk about your business."
        subtitle="Share a few details and our team will respond within one business day."
      />

      <section className="py-20">
        <div className="container-prose grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-lg text-navy">Reach us directly</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Prefer email or a quick chat? We're available across time zones.
              </p>
            </div>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <a
                  href="mailto:support@arthavattaconsulting.com"
                  className="hover:underline text-foreground hover:text-gold transition-colors"
                >
                  support@arthavattaconsulting.com
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <a
                  href="mailto:arthavattaconsulting@gmail.com"
                  className="hover:underline text-foreground hover:text-gold transition-colors"
                >
                  arthavattaconsulting@gmail.com
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <a
                  href="tel:+919711197696"
                  className="hover:underline text-foreground hover:text-gold transition-colors"
                >
                  +91 97111 97696
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <a
                  href="tel:+919508859103"
                  className="hover:underline text-foreground hover:text-gold transition-colors"
                >
                  +91 95088 59103
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <span>
                  Muzaffarpur Nagar Nigam, MS-015-0238, Ground Floor, Pankhatoli, Ward No.
                  25, Aamgola Road, Near Surkhi Mill/Little Champ Kids School, Muzaffarpur,
                  Bihar (BR-10) 842002, IN
                </span>
              </li>
            </ul>
            <a
              href="https://wa.me/919711197696"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[oklch(0.72_0.18_150)] px-5 py-3 text-sm font-semibold text-white shadow-card hover:-translate-y-0.5 transition-transform"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-2 rounded-xl border border-border bg-card p-8 shadow-card space-y-5"
          >
            {status === "ok" && (
              <div className="rounded-md bg-[oklch(0.95_0.05_150)] p-4 text-sm text-[oklch(0.35_0.1_150)]">
                {resultMessage}
              </div>
            )}
            {status === "err" && (
              <div className="rounded-md bg-[oklch(1_0.2_0)] p-4 text-sm text-[oklch(0.5_0.1_0)]">
                {resultMessage || "Please check the form and try again."}
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full name *" name="name" error={errors.name} />
              <Field label="Company" name="company" error={errors.company} />
              <Field label="Email *" name="email" type="email" error={errors.email} />
              <Field label="Phone *" name="phone" type="tel" error={errors.phone} />
              <SelectField
                label="Service interested in *"
                name="service"
                options={services}
                error={errors.service}
              />
              <SelectField label="Country *" name="country" options={countries} error={errors.country} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Message *</label>
              <textarea
                name="message"
                rows={5}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Sending..." : "Request Free Consultation"}
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Your information is confidential and used only to respond to your inquiry.
            </p>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  error,
}: {
  label: string;
  name: string;
  options: string[];
  error?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <select
        name={name}
        defaultValue=""
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <option value="" disabled>
          Select...
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}