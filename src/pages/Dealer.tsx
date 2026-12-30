import { useMemo, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Loader2, Phone } from "lucide-react";
import { submitBooking } from "@/api/bookings";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import PartnerMap from "@/components/PartnerMap";
import FilmVideo from "@/components/home/FilmVideo";
import { MaskText } from "@/components/home/Cinematic";
import { PHOTOS, pick } from "@/components/mediaHelpers";
import SEO from "@/components/SEO";
import { getOrgSchema, getWebPageSchema, getBreadcrumbSchema } from "@/lib/schema";

/** Contact details of the partners. Their names and texts are in the language files under dealerPage.network. */
const ONE_AK = { phone: "+91 98670 84149", email: "oneaknext@gmail.com", lat: 18.5204, lng: 73.8567 };
const KISAN = { phone: "+91 92965 41529", email: "kisankalyanenterprises1@gmail.com", lat: 25.4804, lng: 85.7145 };
const SALES = { phone: "+91 9067404606", email: "sales@autonxt.in" };

const DISPATCH = PHOTOS.find((p) => p.src.endsWith("consignment-dispatch.jpg"))!;
const EMPTY = { name: "", email: "", phone: "", company: "", city: "", state: "", experience: "", message: "" };

const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
const H2 = "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground text-balance md:text-5xl";
const FIELD =
  "w-full rounded-lg border border-input bg-white px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 hover:border-foreground/30 focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary/30";

function Contact({ phone, email }: { phone: string; email: string }) {
  return (
    <p className="flex flex-col gap-1 text-base">
      <a href={tel(phone)} className="w-fit py-1 font-semibold tabular-nums text-foreground hover:text-primary">{phone}</a>
      <a href={`mailto:${email}`} className="w-fit break-all py-1 text-muted-foreground hover:text-primary">{email}</a>
    </p>
  );
}

function Work({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((item) => <li key={item} className="border-t border-border py-3 text-sm text-foreground md:text-base">{item}</li>)}
    </ul>
  );
}

function ApplicationForm() {
  const { t } = useLang();
  const dp = t.dealerPage;
  const f = dp.form;
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // submitBooking reports a failure in its result, it does not throw.
    const result = await submitBooking({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: `[Dealer Inquiry] ${data.company} — ${data.city}, ${data.state}`,
      message: `Company: ${data.company}\nCity: ${data.city}\nState: ${data.state}\nExperience: ${data.experience}\n\n${data.message}`,
      preferredDate: "",
      location: `${data.city}, ${data.state}`,
      type: "DEALER",
    });
    if (result.success) setData(EMPTY);
    setStatus(result.success ? "sent" : "failed");
  };

  if (status === "sent")
    return (
      <div role="status" className="flex min-h-96 flex-col items-start justify-center">
        <CheckCircle2 className="h-10 w-10 text-primary" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{f.successTitle.replace(/!$/, "")}</h3>
        <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted-foreground">{f.successMessage}</p>
        <Button variant="outline" size="lg" className="mt-6 h-12" onClick={() => setStatus("idle")}>{f.submitAnother}</Button>
      </div>
    );

  const input = (key: "name" | "email" | "phone" | "company" | "city" | "experience", props: InputHTMLAttributes<HTMLInputElement>) => (
    <label className={`block ${key === "experience" ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block text-sm font-medium text-foreground">{f[key]}{props.required && <span className="text-primary" aria-hidden> *</span>}</span>
      <input name={key} value={data[key]} onChange={set(key)} placeholder={f[`${key}Placeholder`]} className={`${FIELD} h-12`} {...props} />
    </label>
  );

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {input("name", { required: true, autoComplete: "name" })}
      {input("phone", { required: true, type: "tel", autoComplete: "tel", pattern: "[0-9 +()\\-]{10,}", title: f.phonePlaceholder })}
      {input("email", { required: true, type: "email", autoComplete: "email" })}
      {input("company", { required: true, autoComplete: "organization" })}
      {input("city", { required: true, autoComplete: "address-level2" })}
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">{f.state}<span className="text-primary" aria-hidden> *</span></span>
        <select name="state" required value={data.state} onChange={set("state")} className={`${FIELD} h-12`}>
          <option value="" disabled>{f.statePlaceholder}</option>
          {dp.states.map((state) => <option key={state}>{state}</option>)}
        </select>
      </label>
      {input("experience", {})}
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm font-medium text-foreground">{f.message}</span>
        <textarea name="message" rows={5} value={data.message} onChange={set("message")} placeholder={f.messagePlaceholder} className={`${FIELD} resize-y py-3`} />
      </label>
      <div className="sm:col-span-2">
        {status === "failed" && (
          <p role="alert" className="mb-4 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-foreground">
            {f.errorMessage} <a href={tel(SALES.phone)} className="whitespace-nowrap font-semibold text-primary">{SALES.phone}</a>
          </p>
        )}
        <Button type="submit" size="lg" disabled={status === "sending"} className="h-auto min-h-12 w-full whitespace-normal px-7 py-3 font-semibold sm:w-auto">
          {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> {f.submitting}</> : f.submit}
        </Button>
      </div>
    </form>
  );
}

export default function Dealer() {
  const { t, lang } = useLang();
  const dp = t.dealerPage;
  const { network: n, benefits, directory, form } = dp;
  const title = `${dp.title} ${dp.titleHighlight}`;
  const kisanAddress = directory.dealers.find((d) => d.id === "5")?.address ?? "";

  const pins = useMemo(
    () => [
      { id: "one-ak", name: "One AK Next", address: n.one.role, lat: ONE_AK.lat, lng: ONE_AK.lng },
      { id: "kisan", name: n.two.name, address: kisanAddress, lat: KISAN.lat, lng: KISAN.lng },
    ],
    [n, kisanAddress],
  );

  const schema = [
    getOrgSchema(),
    getWebPageSchema("/dealer", dp.metaTitle, dp.metaDescription, "WebPage", "https://www.autonxt.in/#organization", lang),
    getBreadcrumbSchema("/dealer", [
      { name: t.nav.home, path: "/" },
      { name: t.nav.dealer || "Become a Dealer", path: "/dealer" },
    ]),
  ];

  return (
    <div className="min-h-screen w-full bg-background">
      <SEO title={dp.metaTitle} description={dp.metaDescription} url="/dealer" image="/images/film/real/handover.webp" schema={schema} />

      {/* ── HERO ── */}
      <section className="pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-4 md:px-8 lg:min-h-[calc(100svh-13rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance md:text-6xl xl:text-7xl">
              <MaskText key={title} text={title} />
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">{n.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal px-6 py-3 font-semibold"><a href="#apply">{form.title}</a></Button>
              <Button asChild size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal px-6 py-3 font-semibold"><a href="#partners">{n.seePartners}</a></Button>
            </div>
          </div>
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
              <FilmVideo eager name="real/handover" poster="real/handover" alt={n.filmNote} />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">{n.filmNote}</figcaption>
          </figure>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section id="partners" className="scroll-mt-16 border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className={H2}><MaskText key={directory.title} text={directory.title} /></h2>

          <article className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-20">
            <div className="aspect-[4/5] self-start overflow-hidden rounded-2xl bg-muted md:rounded-3xl">
              <img src="/images/team/dealer/sindhe.webp" alt={n.one.name} width={960} height={1200} loading="lazy" className="h-full w-full object-cover object-top" />
            </div>
            <div className="self-center">
              <h3 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-4xl">{n.one.name}</h3>
              <p className="mt-2 text-base font-medium text-primary md:text-lg">{n.one.role}</p>
              <blockquote className="mt-6 max-w-[34ch] font-display text-xl font-medium leading-snug text-foreground md:text-2xl">“{n.one.quote}”</blockquote>
              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted-foreground">{n.one.about}</p>
              <div className="mt-6"><Work items={n.one.work} /></div>
              <div className="mt-4"><Contact {...ONE_AK} /></div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 px-6 font-semibold"><Link href="/dealer/one-ak">{n.profile} <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 font-semibold"><a href={tel(ONE_AK.phone)}><Phone className="mr-1 h-4 w-4" /> {n.call}</a></Button>
              </div>
            </div>
          </article>

          <article className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-14 md:mt-24 md:grid-cols-2 md:gap-12 md:pt-24 lg:gap-20">
            <div className="self-center">
              <h3 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-4xl">{n.two.name}</h3>
              <p className="mt-2 text-base font-medium text-primary md:text-lg">{n.two.role}</p>
              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted-foreground">{n.two.about}</p>
              <div className="mt-6"><Work items={n.two.work} /></div>
              <div className="mt-4"><Contact {...KISAN} /></div>
              <address className="mt-1 max-w-[52ch] text-sm not-italic leading-relaxed text-muted-foreground">{kisanAddress}</address>
              <Button asChild size="lg" variant="outline" className="mt-5 h-12 px-6 font-semibold"><a href={tel(KISAN.phone)}><Phone className="mr-1 h-4 w-4" /> {n.call}</a></Button>
            </div>
            <PartnerMap pins={pins} label={n.mapLabel} className="h-[420px] overflow-hidden rounded-2xl md:h-auto md:min-h-[560px] md:rounded-3xl" />
          </article>
        </div>
      </section>

      {/* ── WHY PARTNER ── */}
      <section className="border-t border-border bg-background py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <h2 className={`${H2} self-start lg:sticky lg:top-28`}><MaskText key={benefits.title} text={benefits.title} /></h2>
          <dl>
            {benefits.items.map((b) => (
              <div key={b.title} className="border-t border-foreground/15 py-7 last:pb-0 md:py-10">
                <dt className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{b.title}</dt>
                <dd className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted-foreground md:text-lg">{b.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── APPLY ── */}
      <section id="apply" className="scroll-mt-16 border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 className={H2}><MaskText key={form.title} text={form.title} /></h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">{form.subtitle}</p>
            <figure className="mt-8 max-lg:hidden">
              <img src={DISPATCH.src} alt="" width={DISPATCH.w} height={DISPATCH.h} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{pick(DISPATCH.text, lang)}</figcaption>
            </figure>
            <p className="mt-8 text-sm text-muted-foreground">{n.questions}</p>
            <Contact {...SALES} />
          </div>
          <ApplicationForm />
        </div>
      </section>
    </div>
  );
}
