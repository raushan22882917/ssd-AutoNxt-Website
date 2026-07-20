import { MediaItem } from "./MediaLightbox";

// Organized public image paths matching the current Gallery page
const tractor1   = "/images/products/x45h2.webp";
const tractor2   = "/images/products/h55c2.webp";
const trailerImg = "/images/facility/left-wall.webp";
const fieldImg   = "/images/facility/right-wall.webp";
const batteryImg = "/images/products/battery.webp";
const motorImg   = "/images/products/motor.webp";
const logoImg    = "/images/products/logo.webp";

const event1 = "/images/events/event-1.webp";
const event2 = "/images/events/event-2.webp";
const event3 = "/images/events/event-3.webp";
const event4 = "/images/events/event-4.webp";
const event5 = "/images/events/event-5.webp";
const event6 = "/images/events/event-6.webp";
const event7 = "/images/events/event-7.webp";

const newImg1 = "https://media.licdn.com/dms/image/v2/D4D22AQH9WrpnufLWEg/feedshare-shrink_1280/feedshare-shrink_1280/0/1726574390036?e=1785974400&v=beta&t=JEUE_n1CAi4_6j1iKXsmUv6fr8P9k3gjF1rKsEwCI2E";
const newImg2 = "https://media.licdn.com/dms/image/v2/D4D22AQGP9vykfgnHig/feedshare-image-high-res/feedshare-image-high-res/0/1726574390743?e=1785974400&v=beta&t=kQGRt20NeqKE73fU8iH0b3QXQcs6WxYAMhOc2dYjWcQ";
const newImg3 = "https://media.licdn.com/dms/image/v2/D4D22AQH6gIXtq1LWxw/feedshare-image-high-res/feedshare-image-high-res/0/1700982208339?e=1785974400&v=beta&t=R3_ATe_CTMaGexjqKRLWZUXGfm1Acicxrn6zvWQzi-0";
const newImg4 = "https://media.licdn.com/dms/image/v2/D4D22AQHd0Ss0UzFTng/feedshare-image-high-res/feedshare-image-high-res/0/1700982206114?e=1785974400&v=beta&t=BF6pwirIQCkeOsBdoCTbupAWSF4SRg1S1DAs7kk8BLQ";
const newImg5 = "https://media.licdn.com/dms/image/v2/D4D22AQHjOekRmWpwKQ/feedshare-image-high-res/feedshare-image-high-res/0/1726574390306?e=1785974400&v=beta&t=_JQaLHHAqx0NbWVJbwdAr-hcMbDq_7IerjZoZYyxvtc";

const x45h2Image = "/images/products/x45h2/x45h2Image.webp";
const doubletrolleycollection = "/images/products/x45h2/doubletrolleycollection.webp";
const doubletrolleysideangleview = "/images/products/x45h2/doubletrolleysideangleview.webp";
const sideviewdoubletrolleyzoomed = "/images/products/x45h2/sideviewdoubletrolleyzoomed.webp";
const x45h2withironringrim = "/images/products/x45h2/x45h2withironringrim.webp";

const tractorImage = "/images/products/c-series/tractorImage.webp";
const doubletrolleysideview = "/images/products/c-series/doubletrolleysideview.webp";
const image2 = "/images/products/c-series/image2.webp";
const tractorInground = "/images/products/c-series/tractorInground.webp";
const image1 = "/images/products/c-series/image1.webp";

const doubletrolleysidedroneview = "/images/doubletrolleysidedroneview.webp";
const grabber = "/images/grabber.webp";
const grabber1 = "/images/grabber1.webp";
const grabber3 = "/images/grabber3.webp";
const grabber4 = "/images/grabber4.webp";
const implementsImg = "/images/implements.webp";
const x45h2Image1 = "/images/x45h2Image1.webp";
const x45h2Image2 = "/images/x45h2Image2.webp";

export const photoAssets = [
  doubletrolleysidedroneview,
  grabber,
  grabber1,
  grabber3,
  grabber4,
  implementsImg,
  x45h2Image1,
  x45h2Image2,
  tractorImage,
  doubletrolleysideview,
  image2,
  tractorInground,
  image1,
  x45h2Image,
  doubletrolleycollection,
  doubletrolleysideangleview,
  sideviewdoubletrolleyzoomed,
  x45h2withironringrim,
  newImg1,
  newImg2,
  newImg5,
  newImg3,
  newImg4,
  trailerImg,
];

export const eventAssets = [
  event1,
  event2,
  event3,
  event4,
  event5,
  event6,
  event7,
];

export const buildPhotoItems = (t: any): MediaItem[] =>
  photoAssets.map((src, i) => ({
    type: "image" as const,
    src,
    alt: t.galleryPage.photos[i]?.alt || "AutoNxt Electric Tractor in Action",
    label: t.galleryPage.photos[i]?.label || "AutoNxt Electric Tractor Showcase",
  }));

export const buildVideoItems = (t: any): MediaItem[] => {
  const videoIds = ["3PVEHTybb_o", "9Px1KnfeBdY", "kia8cxkaUJc", "u2a1EoXayrk", "UHtiUSmO27I", "Z6107d2ygF0"];
  return videoIds.map((id, idx) => ({
    type: "video" as const,
    src: `https://www.youtube.com/watch?v=${id}`,
    alt: t.galleryPage.videos[idx]?.title || "",
    label: t.galleryPage.videos[idx]?.title || "",
  }));
};

export const buildEventItems = (t: any): MediaItem[] =>
  eventAssets.map((src, i) => {
    // Check if we have a date or specific tag in translations or fall back
    const dateLabel = t.galleryPage.events[i]?.tag === "Event" ? "June 29, 2025" : undefined;
    return {
      type: "event" as const,
      src,
      alt: t.galleryPage.events[i]?.alt || "",
      label: t.galleryPage.events[i]?.label || "",
      date: dateLabel,
    };
  });

export const buildItems = (section: "photos" | "videos" | "events", t: any): MediaItem[] => {
  switch (section) {
    case "photos":
      return buildPhotoItems(t);
    case "videos":
      return buildVideoItems(t);
    case "events":
      return buildEventItems(t);
    default:
      return [];
  }
};
