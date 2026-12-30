import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export type MapPin = { id: string; name: string; address: string; lat: number; lng: number };

const PIN = `<svg width="30" height="38" viewBox="0 0 30 38" aria-hidden="true"><path d="M15 37C15 37 28 23.6 28 14.5A13 13 0 1 0 2 14.5C2 23.6 15 37 15 37Z" fill="#b91c1c" stroke="#fff" stroke-width="2"/><circle cx="15" cy="14.5" r="4.5" fill="#fff"/></svg>`;

/** Leaflet comes from its CDN (the stylesheet is linked in index.html) and is fetched once, only when a map is needed. */
let leaflet: Promise<any> | undefined;
const loadLeaflet = () =>
  (leaflet ??= new Promise((resolve, reject) => {
    if ((window as any).L) return resolve((window as any).L);
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    script.crossOrigin = "";
    script.onload = () => resolve((window as any).L);
    script.onerror = () => { leaflet = undefined; reject(new Error("Leaflet did not load")); };
    document.body.appendChild(script);
  }));

export default function PartnerMap({ pins, label, className = "" }: { pins: MapPin[]; label: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const near = useInView(box, { once: true, margin: "400px" });

  useEffect(() => {
    if (!near) return;
    let map: any;
    let gone = false;
    loadLeaflet()
      .then((L) => {
        if (gone || !box.current) return;
        map = L.map(box.current, { scrollWheelZoom: false, minZoom: 3, maxZoom: 14 });
        map.fitBounds([[7, 68.5], [35.5, 96]]);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);
        const icon = L.divIcon({ className: "custom-red-pin", html: PIN, iconSize: [30, 38], iconAnchor: [15, 37], popupAnchor: [0, -34] });
        pins.forEach((pin) => {
          const popup = document.createElement("div");
          const name = popup.appendChild(document.createElement("strong"));
          name.textContent = pin.name;
          const address = popup.appendChild(document.createElement("div"));
          address.textContent = pin.address;
          L.marker([pin.lat, pin.lng], { icon, title: pin.name, alt: pin.name }).addTo(map).bindPopup(popup);
        });
      })
      .catch((e) => console.error(e));
    return () => { gone = true; map?.remove(); };
  }, [near, pins]);

  return <div ref={box} role="region" aria-label={label} className={`isolate bg-muted ${className}`} />;
}
