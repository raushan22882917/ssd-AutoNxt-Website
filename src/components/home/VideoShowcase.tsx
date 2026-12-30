import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import SectionHeading from "@/components/home/SectionHeading";
import Tilt3D from "@/components/ui/tilt-3d";
import { OptimizedImg } from "@/components/ui/optimized-img";

const VIDEO_IDS = [
  "3PVEHTybb_o",
  "9Px1KnfeBdY",
  "kia8cxkaUJc",
  "u2a1EoXayrk",
  "UHtiUSmO27I",
  "Z6107d2ygF0",
];

function VideoShowcase() {
  const { t } = useLang();

  return (
    <section className="bg-background py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading tag={t.home.videoActionTag} title={t.home.videoHeading} desc={t.home.videoSub} action={
          <a
            href="https://www.youtube.com/@autonxtautomation8368"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:ml-0"
          >
            <Button
              variant="outline"
              className="border-border hover:border-primary hover:text-primary gap-2 font-semibold"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FF0000]">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              {t.home.viewChannel}
            </Button>
          </a>
        } />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {t.home.videos.map((title, i) => {
            const id = VIDEO_IDS[i];
            return (
              <Tilt3D key={id} max={i === 0 ? 4 : 7} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
              <motion.a
                href={`https://www.youtube.com/watch?v=${id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-2xl border border-border bg-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
              >
                <div className={`relative w-full flex-1 overflow-hidden ${i === 0 ? "min-h-[220px]" : "aspect-video"}`}>
                  <OptimizedImg
                    src={`/images/videos/${id}.jpg`}
                    alt={title}
                    className="absolute inset-0 h-full w-full object-cover tilt-photo"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`flex items-center justify-center rounded-full bg-primary ${i === 0 ? "h-20 w-20" : "h-12 w-12"}`}>
                      <div className="w-0 h-0 border-t-[8px] border-b-[8px] border-l-[14px] border-transparent border-l-white ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="px-4 py-3">
                  <p className={`font-medium leading-snug text-foreground ${i === 0 ? "text-lg" : "text-sm"}`}>
                    {title}
                  </p>
                </div>
              </motion.a>
              </Tilt3D>
            );
          })}
        </div>

        <div className="mt-8 md:mt-10">
          <Link href="/gallery">
            <Button
              variant="outline"
              className="border-border hover:border-primary hover:text-primary font-semibold gap-2"
              data-testid="btn-view-all-videos"
            >
              {t.home.viewGallery} <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default VideoShowcase;
