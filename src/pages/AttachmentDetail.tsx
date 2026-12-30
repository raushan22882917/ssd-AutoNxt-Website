import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import { specText } from "@/i18n/specText";
import {
  getOrgSchema,
  getWebSiteSchema,
  getWebPageSchema,
  getBreadcrumbSchema,
  getProductSchema
} from "@/lib/schema";

import { ArrowRight, CheckCircle2, Smile } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { ClosingScene, ProductHero, ScrollStory } from "@/components/product/ProductParts";
import { modelImg } from "@/data/tractorModels";

export default function AttachmentDetail({
  params,
}: {
  params: { slug: string };
}) {
  const { t, lang } = useLang();

  const attsFromT = t.attachmentDetailPage.attachments;
  const slug = params?.slug ?? "bucket";
  const attachmentData = attsFromT[slug as "bucket" | "catcher" | "loader"] || attsFromT.bucket;

  if (!attachmentData) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-foreground text-4xl font-bold mb-5">
            {t.attachmentDetailPage.productNotFound}
          </h1>

          <Button asChild>
            <Link href="/product">
              {t.attachmentDetailPage.backToProducts}
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const specLabels = [
    attachmentData.specs.widthLabel,
    attachmentData.specs.capacityLabel,
    attachmentData.specs.materialLabel,
    attachmentData.specs.weightLabel,
    attachmentData.specs.powerLabel,
    attachmentData.specs.batteryLabel,
    attachmentData.specs.runtimeLabel,
    attachmentData.specs.chargingLabel,
  ];
  const specValues = [
    attachmentData.specs.width,
    attachmentData.specs.capacity,
    attachmentData.specs.material,
    attachmentData.specs.weight,
    attachmentData.specs.power,
    attachmentData.specs.battery,
    attachmentData.specs.runtime,
    attachmentData.specs.charging,
  ];
  const specs = specLabels.map((label, idx) => ({ label, value: specValues[idx] }));

  const IMPLEMENT_ASSETS: Record<string, { image: string }> = {
    bucket: {
      image: "/images/implement/bucket-removebg-preview.webp"
    },
    catcher: {
      image: "/images/implement/catcher.png"
    },
    loader: {
      image: "/images/implement/loader-removebg-preview.webp"
    },
  };

  const key = slug in IMPLEMENT_ASSETS ? slug : "bucket";
  const assets = IMPLEMENT_ASSETS[key];

  const att = {
    ...attachmentData,
    compatibility: [
      "AutoNxt X45H2",
      "AutoNxt X45C2",
      "AutoNxt H55C2",
    ],
    specs,
  };

  const productSchema = getProductSchema(
    `attachment/${slug}`,
    att.name,
    att.desc,
    assets.image,
    att.specs.map((spec: any) => ({ label: spec.label, value: spec.value })),
    undefined,
    "Tractor Attachment",
    undefined,
    lang
  );

  const breadcrumbSchema = getBreadcrumbSchema(`/product/attachment/${slug}`, [
    { name: t.nav.home || "Home", path: "/" },
    { name: t.nav.product || "Products", path: "/product" },
    { name: att.name, path: `/product/attachment/${slug}` }
  ]);

  const attachmentPageSchemas = [
    getOrgSchema(),
    getWebSiteSchema(),
    getWebPageSchema(`/product/attachment/${slug}`, `${att.name} — Tractor Attachment | AutoNxt`, att.desc, "WebPage", `https://www.autonxt.in/product/attachment/${slug}#product`, lang),
    productSchema,
    breadcrumbSchema
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO 
        title={`${att.name} — Tractor Attachment | AutoNxt`} 
        description={att.desc} 
        url={`/product/attachment/${slug}`}
        schema={attachmentPageSchemas}
        image={assets.image}
      />

      <ProductHero
        crumbs={[
          { label: t.nav.home || "Home", href: "/" },
          { label: t.nav.product || "Products", href: "/product" },
          { label: att.name },
        ]}
        name={att.name}
        facts={[t.attachmentDetailPage.availableNow, att.type]}
        tagline={att.tagline}
        desc={att.desc}
        film={key}
        figures={att.specs.slice(0, 4)}
        actions={
          <Button asChild size="lg" className="h-12 px-7 font-semibold">
            <Link href="/book">
              {t.attachmentDetailPage.quoteBtn} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <ScrollStory clips={key === "loader" ? ["briquettes", "loader", "grabber"] : key === "catcher" ? ["bales", "grabber", "briquettes"] : ["grabber", "loader", "briquettes"]} title={t.attachmentDetailPage.whyChoose} items={att.features} />

      {/* HIGHLIGHTS */}
      <section className="border-y border-border bg-white">
        <ul className="container mx-auto grid grid-cols-1 gap-x-10 gap-y-4 px-4 py-10 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          {att.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base text-foreground">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {item}
            </li>
          ))}
        </ul>
      </section>

      {/* SPECIFICATIONS */}
      <section className="py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={t.attachmentDetailPage.specifications} title={t.attachmentDetailPage.technicalDetails} />
          <dl className="grid grid-cols-1 gap-x-16 border-t border-foreground/15 md:grid-cols-2">
            {att.specs.map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-6 border-b border-border py-4">
                <dt className="text-base text-muted-foreground">{spec.label}</dt>
                <dd className="text-right font-display text-lg font-semibold text-foreground md:text-xl">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-base text-muted-foreground">
            {[t.attachmentDetailPage.stats].flatMap((x) => [
              [x.support, x.supportVal], [x.availability, x.availabilityVal], [x.response, x.responseVal],
            ]).map(([label, value]) => (
              <li key={label}>{label} <span className="font-semibold text-foreground">{value}</span></li>
            ))}
          </ul>
          <p className="mt-8 flex items-center gap-3 text-base font-semibold text-foreground">
            <Smile className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            {specText("Brochure coming soon", lang)}. {specText("Thank you for your patience!", lang)}
          </p>
        </div>
      </section>

      {/* COMPATIBLE TRACTORS */}
      <section className="border-t border-border bg-white py-14 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading tag={att.name} title={t.home.film.worksWith} />
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {["x45h2", "x45c2", "h55c2"].map((slug) => (
              <li key={slug}>
                <Link href={`/product/${slug}`} className="group block rounded-2xl bg-background p-6 transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary">
                  <img src={modelImg(slug)} alt="" width={800} height={566} loading="lazy" className="w-full object-contain" />
                  <span className="mt-4 flex items-center justify-between font-display text-xl font-semibold text-foreground group-hover:text-primary">
                    AutoNxt {slug.toUpperCase()} <ArrowRight className="h-5 w-5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingScene
        film={key}
        title={att.tagline}
        action={
          <Button asChild size="lg" className="h-12 px-8 font-semibold">
            <Link href="/book">
              {t.attachmentDetailPage.quoteBtn} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        }
      />
    </div>
  );
}