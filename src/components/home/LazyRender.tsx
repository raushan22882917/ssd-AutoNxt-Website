import { useEffect, useRef, useState } from "react";

// The build prerenders pages in headless Chromium (port 3002). Render everything eagerly there
// so below-the-fold sections (e.g. the FAQ) land in the static HTML read by crawlers and AI engines.
const isPrerender =
  typeof window !== "undefined" &&
  (navigator.webdriver || window.location.port === "3002");

interface LazyRenderProps {
  children: React.ReactNode;
  minHeight?: string;
  placeholder?: React.ReactNode;
}

function LazyRender({
  children,
  minHeight = "600px",
  placeholder = null,
}: LazyRenderProps) {
  const sectionRef =
    useRef<HTMLDivElement | null>(null);

  const [hasBeenVisible, setHasBeenVisible] =
    useState(isPrerender);

  useEffect(() => {
    if (hasBeenVisible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasBeenVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "300px" },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{
        minHeight: hasBeenVisible
          ? undefined
          : minHeight,
      }}
    >
      {hasBeenVisible ? children : placeholder}
    </div>
  );
}

export default LazyRender;