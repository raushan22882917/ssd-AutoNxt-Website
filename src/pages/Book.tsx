import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitBooking } from "@/api/bookings";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import { line } from "@/components/ArticleIndex";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

const PHONE = "+91 9067404606";
const EMAIL = "sales@autonxt.in";
const MAP = "https://www.google.com/maps/search/?api=1&query=704+%26+705+Amfotech+IT+Park,+Thane,+Maharashtra";
const MODELS = ["X45H2", "X45C2", "H55C2"];
const FIELD = "w-full rounded-lg border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/80 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20";
const EMPTY = { name: "", phone: "", email: "", location: "", preferredDate: "", message: "" };

/** Links into this page can carry ?model=x45h2, or ?subject= and ?message= (from the savings calculator). */
const fromLink = () => {
  const q = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const model = (q.get("model") ?? "").toUpperCase();
  return { model: /^[XH]\d{2}[A-Z]\d$/.test(model) ? model : "", subject: q.get("subject") ?? "", message: q.get("message") ?? "" };
};

const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function DemoForm() {
  const { t } = useLang();
  const f = t.bookPage.form;
  const [link] = useState(fromLink);
  const [model, setModel] = useState(link.model);
  const [data, setData] = useState({ ...EMPTY, message: link.message });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const models = link.model && !MODELS.includes(link.model) ? [link.model, ...MODELS] : MODELS;
  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // submitBooking reports a failure in its result, it does not throw.
    const result = await submitBooking({
      ...data,
      subject: [link.subject, `Demo: ${model ? `AutoNxt ${model}` : "any model"}`].filter(Boolean).join(" | "),
      type: "BOOKING",
    });
    if (result.success) setData(EMPTY);
    setStatus(result.success ? "sent" : "failed");
  };

  if (status === "sent")
    return (
      <div role="status" className="flex min-h-96 flex-col items-start justify-center">
        <CheckCircle2 className="h-10 w-10 text-primary" strokeWidth={1.5} />
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{f.sentTitle}</h2>
        <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted-foreground">{f.success}</p>
        <Button variant="outline" size="lg" className="mt-6 h-12" onClick={() => setStatus("idle")}>{f.another}</Button>
      </div>
    );

  const input = (key: "name" | "phone" | "email" | "location" | "preferredDate", label: string, props: InputHTMLAttributes<HTMLInputElement>, wide = false) => (
    <label className={`block min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block text-sm font-medium text-foreground">{label}{props.required && <span className="text-primary" aria-hidden> *</span>}</span>
      <input name={key} value={data[key]} onChange={set(key)} className={`${FIELD} h-12 min-w-0 appearance-none`} {...props} />
    </label>
  );

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{f.send}</h2>
        <p className="mt-2 text-base text-muted-foreground">{f.desc}</p>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium text-foreground">{f.whichModel}</legend>
        <div className="flex flex-wrap gap-2">
          {[...models, ""].map((m) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="model" value={m} checked={model === m} onChange={() => setModel(m)} className="peer sr-only" />
              <span className="flex h-11 items-center rounded-lg bg-muted px-4 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/10 peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">{m || f.anyModel}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {input("name", f.name, { required: true, autoComplete: "name" })}
      {input("phone", f.phone, { required: true, type: "tel", autoComplete: "tel", pattern: "[0-9 +()\\-]{10,}", title: "+91 98765 43210" })}
      {input("email", f.email, { required: true, type: "email", autoComplete: "email" }, true)}
      {input("location", f.location, { autoComplete: "address-level2" })}
      {input("preferredDate", f.date, { type: "date", min: tomorrow() })}
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm font-medium text-foreground">{f.message}</span>
        <textarea name="message" rows={4} value={data.message} onChange={set("message")} placeholder={f.help} className={`${FIELD} resize-y py-3`} />
      </label>
      <div className="sm:col-span-2">
        {status === "failed" && (
          <p role="alert" className="mb-4 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-foreground">
            {f.failed} <a href="tel:+919067404606" className="whitespace-nowrap font-semibold text-primary">{PHONE}</a>
          </p>
        )}
        <Button type="submit" size="lg" disabled={status === "sending"} className="h-auto min-h-12 w-full whitespace-normal px-7 py-3 text-base font-semibold">
          {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> {f.submitting}</> : f.submitBtn}
        </Button>
      </div>
    </form>
  );
}

export default function Book() {
  const { t, lang } = useLang();
  const b = t.bookPage;
  const c = b.contactInfo;
  const title = line(`${b.title.trim()} ${b.titleHighlight}`);
  const link = "font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline";
  const contact = [
    { label: c.call, value: <a href="tel:+919067404606" className={`${link} tabular-nums`}>{PHONE}</a> },
    { label: c.email, value: <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a> },
    { label: c.visit, value: <a href={MAP} target="_blank" rel="noopener noreferrer" className={link}>{c.visitVal}</a> },
    { label: c.hours, value: <span className="font-semibold text-foreground">{c.hoursVal}</span> },
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO
        title={b.metaTitle}
        description={b.metaDescription}
        url="/book"
        schema={[
          getOrgSchema(),
          getWebPageSchema("/book", b.metaTitle, b.metaDescription, "ContactPage", "https://www.autonxt.in/#localbusiness", lang),
          getBreadcrumbSchema("/book", [{ name: t.nav.home, path: "/" }, { name: t.nav.bookNow || "Book Now", path: "/book" }]),
        ]}
      />
      <section className="pb-14 pt-24 md:pb-24 md:pt-32">
        <div className="container mx-auto grid grid-cols-1 gap-x-16 gap-y-8 px-4 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:grid-rows-[auto_1fr]">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl"><MaskText key={title} text={title} /></h1>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">{b.desc}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5 sm:p-8 md:rounded-3xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"><DemoForm /></div>
          <div className="lg:col-start-1">
            <figure>
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
                <FilmVideo eager name="real/tow" poster="real/tow" alt={t.home.real.clips.tow} />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">{t.home.real.clips.tow}</figcaption>
            </figure>
            <h2 className="mt-10 font-display text-2xl font-semibold tracking-tight text-foreground">{c.title}</h2>
            <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {contact.map((i) => (
                <div key={i.label} className="border-t border-border py-4">
                  <dt className="text-sm text-muted-foreground">{i.label}</dt>
                  <dd className="mt-1 text-base">{i.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
