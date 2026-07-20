import { motion } from "framer-motion";
import { Link } from "wouter";
import { Home, Package, ArrowRight, Search, Zap, Images, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";

export default function NotFound() {
  const { t } = useLang();

  const quickLinks = [
    {
      icon: Zap,
      label: "Electric Tractors",
      desc: "X45H2, H55C2 & X45C2",
      href: "/electric-tractors",
      id: "btn-404-electric-tractors"
    },
    {
      icon: Package,
      label: "All Products",
      desc: "Tractors & Attachments",
      href: "/product",
      id: "btn-404-products"
    },
    {
      icon: Images,
      label: "Gallery",
      desc: "Photos & Videos",
      href: "/gallery",
      id: "btn-404-gallery"
    },
    {
      icon: Phone,
      label: "Book a Demo",
      desc: "Talk to our team",
      href: "/book",
      id: "btn-404-book"
    },
  ];

  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center px-4 py-20">
      <SEO
        title="Page Not Found | AutoNxt"
        description="The page you were looking for doesn't exist. Navigate back to AutoNxt's homepage or explore our electric tractors."
        robots="noindex, nofollow"
      />

      <div className="w-full max-w-2xl text-center">
        {/* Large 404 display */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative mb-8"
        >
          <p
            className="text-[10rem] sm:text-[14rem] font-bold leading-none select-none"
            style={{
              background: "linear-gradient(135deg, hsl(0,72%,40%) 0%, hsl(0,72%,25%) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              opacity: 0.15,
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-hidden="true"
          >
            404
          </p>
          <div className="relative z-10 pt-10 pb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
              <Search className="w-9 h-9 text-primary" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Page not found
            </h1>
            <p className="text-muted-foreground text-base max-w-sm mx-auto leading-relaxed">
              The page you're looking for doesn't exist or has been moved. Let's get you back on track.
            </p>
          </div>
        </motion.div>

        {/* Primary actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
        >
          <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 font-semibold h-12 px-8" id="btn-404-home">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-8 font-semibold" id="btn-404-all-products">
            <Link href="/product">
              <Package className="w-4 h-4 mr-2" />
              View Products
            </Link>
          </Button>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="flex-1 h-px bg-border" />
          <span className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">
            Or explore
          </span>
          <div className="flex-1 h-px bg-border" />
        </motion.div>

        {/* Quick links grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {quickLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              id={link.id}
              className="group flex flex-col items-center gap-2 bg-card border border-border rounded-2xl p-4 hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-semibold text-xs leading-snug">{link.label}</p>
                <p className="text-muted-foreground text-[10px] mt-0.5">{link.desc}</p>
              </div>
              <ArrowRight className="w-3 h-3 text-muted-foreground/50 group-hover:text-primary/60 transition-colors" />
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
